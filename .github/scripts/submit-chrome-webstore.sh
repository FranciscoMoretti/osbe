#!/usr/bin/env bash
set -euo pipefail

if [ -z "${SUBMIT_KEYS:-}" ]; then
  echo "SUBMIT_KEYS is required"
  exit 1
fi

if [ -z "${ZIP_PATH:-}" ]; then
  echo "ZIP_PATH is required"
  exit 1
fi

if [ -z "${CONFIG_PATH:-}" ] || [ ! -f "$CONFIG_PATH" ]; then
  echo "CONFIG_PATH must point to an extension.config.json file"
  exit 1
fi

client_id="$(jq -r '.chrome.clientId' <<< "$SUBMIT_KEYS")"
client_secret="$(jq -r '.chrome.clientSecret' <<< "$SUBMIT_KEYS")"
refresh_token="$(jq -r '.chrome.refreshToken' <<< "$SUBMIT_KEYS")"
expected_extension_id="$(jq -r '.store.storeId // empty' "$CONFIG_PATH")"

for value_name in client_id client_secret refresh_token; do
  value="${!value_name}"
  if [ -z "$value" ] || [ "$value" = "null" ]; then
    echo "SUBMIT_KEYS is missing chrome.${value_name}"
    exit 1
  fi
done

if [ -z "$expected_extension_id" ]; then
  echo "$CONFIG_PATH is missing store.storeId; complete the first manual submission and persist the assigned ID"
  exit 1
fi

extension_id="$expected_extension_id"
publisher_id="${CHROME_WEB_STORE_PUBLISHER_ID:-cb34bb3b-8b83-4527-99df-ec17a12d952c}"

token_response="$(mktemp)"
token_status="$(
  curl -sS -o "$token_response" -w "%{http_code}" \
    -X POST "https://oauth2.googleapis.com/token" \
    -d "client_id=${client_id}" \
    -d "client_secret=${client_secret}" \
    -d "refresh_token=${refresh_token}" \
    -d "grant_type=refresh_token"
)"

if [ "$token_status" != "200" ]; then
  echo "OAuth token request failed with HTTP ${token_status}"
  jq . "$token_response" || cat "$token_response"
  exit 1
fi

access_token="$(jq -r '.access_token' "$token_response")"

status_url="https://chromewebstore.googleapis.com/v2/publishers/${publisher_id}/items/${extension_id}:fetchStatus"
fetch_status() {
  curl -fsS -H "Authorization: Bearer ${access_token}" "$status_url"
}

print_status() {
  jq '{
    published: (.publishedItemRevisionStatus | {state, versions: [.distributionChannels[]?.crxVersion]}),
    submitted: (.submittedItemRevisionStatus | {state, versions: [.distributionChannels[]?.crxVersion]}),
    takenDown: (.takenDown // false),
    warned: (.warned // false)
  }'
}

replace_pending=false
if [ "${CANCEL_PENDING_SUBMISSION:-false}" = "true" ]; then
  if [ "$CONFIG_PATH" != "extensions/site-blocker/extension.config.json" ] ||
     [ "$(unzip -p "$ZIP_PATH" manifest.json | jq -r .version)" != "0.1.1" ]; then
    echo "Expected the Site Blocker 0.1.1 package"
    exit 1
  fi

  store_status="$(fetch_status)"
  echo "Chrome Web Store status before submission:"
  print_status <<< "$store_status"

  published_version="$(jq -r '.publishedItemRevisionStatus.distributionChannels[0].crxVersion // ""' <<< "$store_status")"
  submitted_version="$(jq -r '.submittedItemRevisionStatus.distributionChannels[0].crxVersion // ""' <<< "$store_status")"
  submitted_state="$(jq -r '.submittedItemRevisionStatus.state // ""' <<< "$store_status")"

  if [ "$published_version" = "0.1.1" ] ||
     { [ "$submitted_version" = "0.1.1" ] && [ "$submitted_state" = "PENDING_REVIEW" ]; }; then
    echo "Site Blocker 0.1.1 is already published or in review"
    exit 0
  fi

  if jq -e '.takenDown == true or .warned == true' <<< "$store_status" > /dev/null; then
    echo "The store reports a policy warning or takedown"
    exit 1
  fi

  case "$submitted_state" in
    PENDING_REVIEW)
      if [ "$submitted_version" != "0.1.0" ]; then
        echo "Only the previous Site Blocker 0.1.0 review can be replaced"
        exit 1
      fi
      replace_pending=true
      ;;
    ""|CANCELLED|PUBLISHED)
      ;;
    *)
      echo "The submitted revision is in state $submitted_state"
      exit 1
      ;;
  esac
fi

if [ "$replace_pending" = "true" ]; then
  cancel_response="$(mktemp)"
  cancel_status="$(
    curl -sS -o "$cancel_response" -w "%{http_code}" \
      -X POST \
      -H "Authorization: Bearer ${access_token}" \
      -H "Content-Length: 0" \
      "https://chromewebstore.googleapis.com/v2/publishers/${publisher_id}/items/${extension_id}:cancelSubmission"
  )"

  echo "Chrome Web Store cancel response (${cancel_status}):"
  if [ -s "$cancel_response" ]; then
    jq . "$cancel_response" || cat "$cancel_response"
  fi

  if [ "$cancel_status" != "200" ] && [ "$cancel_status" != "204" ]; then
    exit 1
  fi
fi

upload_response="$(mktemp)"
upload_status="$(
  curl -sS -o "$upload_response" -w "%{http_code}" \
    -X PUT \
    -H "Authorization: Bearer ${access_token}" \
    -H "x-goog-api-version: 2" \
    -H "Content-Type: application/zip" \
    --data-binary "@${ZIP_PATH}" \
    "https://www.googleapis.com/upload/chromewebstore/v1.1/items/${extension_id}?uploadType=media"
)"

echo "Chrome Web Store upload response (${upload_status}):"
jq . "$upload_response" || cat "$upload_response"

if [ "$upload_status" != "200" ]; then
  exit 1
fi

upload_state="$(jq -r '.uploadState // empty' "$upload_response")"
if [ "$upload_state" != "SUCCESS" ]; then
  echo "Upload did not finish successfully: ${upload_state}"
  exit 1
fi

publish_response="$(mktemp)"
publish_status="$(
  curl -sS -o "$publish_response" -w "%{http_code}" \
    -X POST \
    -H "Authorization: Bearer ${access_token}" \
    -H "x-goog-api-version: 2" \
    -H "Content-Length: 0" \
    "https://www.googleapis.com/chromewebstore/v1.1/items/${extension_id}/publish?publishTarget=default"
)"

echo "Chrome Web Store publish response (${publish_status}):"
jq . "$publish_response" || cat "$publish_response"

if jq -e '.status | index("OK") or index("ITEM_PENDING_REVIEW")' "$publish_response" > /dev/null; then
  if store_status="$(fetch_status)"; then
    echo "Chrome Web Store status after submission:"
    print_status <<< "$store_status"
  fi
  exit 0
fi

exit 1
