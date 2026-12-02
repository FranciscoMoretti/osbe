import { ExternalLink, ShieldX } from "lucide-react"
import * as React from "react"
import { useEffect, useMemo, useRef, useState } from "react"

import "~style.css"

import { openOptionsPage } from "@osbe/extension-kit/tabs"
import { Button } from "@osbe/ui/components/button"

import { readState, subscribeToStateChanges } from "~/lib/storage"
import { DEFAULT_STATE, type AppState } from "~/lib/types"

function BlockedPage() {
  const [state, setState] = useState<AppState>(DEFAULT_STATE)
  const [ready, setReady] = useState(false)
  const ruleId = new URLSearchParams(window.location.search).get("rule")
  const rule = useMemo(
    () => state.rules.find((candidate) => candidate.id === ruleId),
    [ruleId, state.rules]
  )

  useEffect(() => {
    let active = true

    const refreshState = () => {
      void readState()
        .then((nextState) => {
          if (active) {
            setState(nextState)
          }
        })
        .catch(() => {
          // Keep the blocked page usable when an extension reload invalidates it.
        })
        .finally(() => {
          if (active) setReady(true)
        })
    }

    refreshState()

    const unsubscribe = subscribeToStateChanges(refreshState)

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  if (!ready) return null
  if (state.settings.studyBreak === true) return <StudyBreak />

  return (
    <main className="osbe-blocked-page">
      <section className="osbe-blocked-card">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-700">
            <ShieldX className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold leading-8">
              Blocked by OSBE Site Blocker
            </h1>
            <p className="mt-2 text-base leading-7 text-muted-foreground">
              This page matches an active local block rule. Manage access in the
              dashboard.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-lg border bg-muted/50 p-4">
          <span className="osbe-label">Matched rule</span>
          <p className="mt-2 text-base font-bold leading-6">
            {rule?.domain || "Blocked website"}
          </p>
          <p className="mt-1 break-all font-mono text-sm leading-5 text-muted-foreground">
            {rule
              ? "Includes all pages and subdomains"
              : "Open the dashboard to review rule details."}
          </p>
        </div>

        <Button className="mt-6" onClick={openDashboard} type="button">
          <ExternalLink />
          Open dashboard
        </Button>
      </section>
    </main>
  )
}

function StudyBreak() {
  const frame = useRef<HTMLIFrameElement>(null)
  const [revision] = useState(() => crypto.randomUUID())

  useEffect(() => {
    let complete = false
    function onMessage(event: MessageEvent) {
      const child = frame.current?.contentWindow
      if (
        !child ||
        event.source !== child ||
        event.origin !== "null" ||
        event.data?.revision !== revision
      ) {
        return
      }
      if (event.data.type === "activity-complete") complete = true
      if (event.data.type === "activity-restart") complete = false
      if (event.data.type === "open-dashboard" && complete) {
        void openOptionsPage().catch(() => {
          child.postMessage({ type: "dashboard-unavailable" }, "*")
        })
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [revision])

  return (
    <iframe
      ref={frame}
      className="block h-dvh w-full border-0"
      title="Life in the UK study break"
      src={chrome.runtime.getURL(
        `sandboxes/study-break.html?revision=${revision}`
      )}
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
    />
  )
}

async function openDashboard() {
  await openOptionsPage()
}

export default BlockedPage
