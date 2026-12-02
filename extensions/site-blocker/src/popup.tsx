import {
  ExternalLink,
  PauseCircle,
  ShieldAlert,
  ShieldCheck
} from "lucide-react"
import * as React from "react"
import { useEffect, useMemo, useState } from "react"

import "~style.css"

import { getActiveTab, openOptionsPage } from "@osbe/extension-kit/tabs"
import { Button } from "@osbe/ui/components/button"
import { ExtensionBrand } from "@osbe/ui/components/extension-brand"
import { PopupShell, StatusPanel } from "@osbe/ui/components/extension-shell"
import iconUrl from "data-base64:../assets/icon.png"

import { findMatchingRule } from "~/lib/matcher"
import { readState, subscribeToStateChanges, writeState } from "~/lib/storage"
import { DEFAULT_STATE, type AppState } from "~/lib/types"

function IndexPopup() {
  const [state, setState] = useState<AppState>(DEFAULT_STATE)
  const [currentUrl, setCurrentUrl] = useState("")
  const [loaded, setLoaded] = useState(false)
  const [resuming, setResuming] = useState(false)
  const [resumeError, setResumeError] = useState(false)

  useEffect(() => {
    readState().then((nextState) => {
      setState(nextState)
      setLoaded(true)
    })

    getCurrentTabUrl().then(setCurrentUrl)

    return subscribeToStateChanges(() => {
      readState().then(setState)
    })
  }, [])

  const match = useMemo(
    () => (currentUrl ? findMatchingRule(state, currentUrl) : null),
    [currentUrl, state]
  )

  async function resumeBlocking() {
    setResuming(true)
    setResumeError(false)

    try {
      const current = await readState()
      const updated = await writeState({
        ...current,
        settings: { ...current.settings, paused: false }
      })
      setState(updated)
    } catch {
      setResumeError(true)
    } finally {
      setResuming(false)
    }
  }

  const showResume = state.settings.paused || resuming

  const status = state.settings.paused
    ? {
        icon: <PauseCircle className="h-5 w-5" />,
        label: "Blocking paused",
        detail: "All dashboard rules are temporarily paused.",
        tone: "warning" as const
      }
    : match?.reason === "blocked"
      ? {
          icon: <ShieldAlert className="h-5 w-5" />,
          label: "This site is blocked",
          detail: `${match.rule.domain} includes this website.`,
          tone: "error" as const
        }
      : {
          icon: <ShieldCheck className="h-5 w-5" />,
          label: "Blocking active",
          detail: loaded
            ? "No active rule blocks the current tab."
            : "Reading local rule state...",
          tone: loaded ? ("success" as const) : ("neutral" as const)
        }

  return (
    <PopupShell className="w-[382px] overflow-hidden">
      <ExtensionBrand
        className="mb-4"
        description="Dashboard-managed rules"
        iconSrc={iconUrl}
        name="Site Blocker"
      />

      <StatusPanel
        aria-live="polite"
        description={status.detail}
        icon={status.icon}
        title={status.label}
        tone={status.tone}
      />

      <div className="mt-4 grid gap-2">
        {showResume ? (
          <Button disabled={resuming} onClick={resumeBlocking} type="button">
            <ShieldCheck data-icon="inline-start" />
            {resuming ? "Resuming blocking…" : "Resume blocking"}
          </Button>
        ) : null}
        {resumeError ? (
          <p className="text-sm text-destructive" role="alert">
            Couldn’t resume blocking. Try again.
          </p>
        ) : null}
        <Button
          onClick={openDashboard}
          type="button"
          variant={showResume ? "outline" : "default"}>
          <ExternalLink data-icon="inline-start" />
          Open dashboard
        </Button>
      </div>
    </PopupShell>
  )
}

async function getCurrentTabUrl() {
  if (typeof chrome === "undefined" || !chrome.tabs?.query) {
    return window.location.href
  }

  const tab = await getActiveTab()

  return tab?.url || ""
}

async function openDashboard() {
  await openOptionsPage()
  window.close()
}

export default IndexPopup
