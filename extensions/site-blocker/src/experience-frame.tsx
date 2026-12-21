import { openOptionsPage } from "@osbe/extension-kit/tabs"
import { Button } from "@osbe/ui/components/button"
import * as React from "react"

import type { Experience } from "./lib/types"

export function ExperienceFrame({
  value,
  onFailure,
  preview = false
}: {
  value: Experience
  onFailure: () => void
  preview?: boolean
}) {
  const frame = React.useRef<HTMLIFrameElement>(null)
  const [complete, setComplete] = React.useState(false)
  const [loaded, setLoaded] = React.useState(false)
  React.useEffect(() => {
    if (loaded) return
    const timer = window.setTimeout(onFailure, 12000)
    return () => window.clearTimeout(timer)
  }, [loaded, onFailure])

  React.useEffect(() => {
    function receive(event: MessageEvent) {
      if (
        event.source &&
        event.source === frame.current?.contentWindow &&
        event.origin === new URL(value.url).origin &&
        event.data?.type === "osbe:activity-complete"
      )
        setComplete(true)
    }
    window.addEventListener("message", receive)
    return () => window.removeEventListener("message", receive)
  }, [value.url])

  async function checkFrame() {
    // Chrome also fires load for an error document (including X-Frame-Options).
    try {
      const tab = await chrome.tabs.getCurrent()
      if (tab?.id !== undefined) {
        const frames = await chrome.webNavigation.getAllFrames({
          tabId: tab.id
        })
        const child = frames?.find((item) => item.parentFrameId === 0)
        if (child?.errorOccurred || child?.url.startsWith("chrome-error:")) {
          onFailure()
          return
        }
      }
    } catch {
      // A failed navigation check should not leave a blank blocked page.
      onFailure()
      return
    }
    setLoaded(true)
  }

  return (
    <div
      className={
        preview
          ? "relative h-64 overflow-hidden rounded-md border"
          : "fixed inset-0"
      }>
      <iframe
        ref={frame}
        className="block h-full w-full border-0"
        title="Custom blocked page"
        src={value.url}
        sandbox="allow-scripts allow-same-origin"
        referrerPolicy="no-referrer"
        onLoad={checkFrame}
        onError={onFailure}
      />
      {!preview && (!value.waitForCompletion || complete) && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <Button
            type="button"
            className="shadow-lg"
            onClick={() => void openOptionsPage()}>
            Open dashboard
          </Button>
        </div>
      )}
    </div>
  )
}
