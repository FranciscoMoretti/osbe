import { Button } from "@osbe/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@osbe/ui/components/dialog"
import { Input } from "@osbe/ui/components/input"
import { Globe2 } from "lucide-react"
import * as React from "react"

import { ExperienceFrame } from "./experience-frame"
import { parseExperience } from "./lib/experience"
import type { Experience } from "./lib/types"

const STOIC = "https://osbe-stoic.vercel.app/"

export function ExperienceSettings({
  value,
  disabled,
  onSave
}: {
  value?: Experience
  disabled: boolean
  onSave: (value?: Experience) => Promise<void>
}) {
  const [open, setOpen] = React.useState(false)
  const [custom, setCustom] = React.useState(false)
  const [url, setUrl] = React.useState("")
  const [wait, setWait] = React.useState(false)
  const [preview, setPreview] = React.useState<"off" | "active" | "failed">(
    "off"
  )
  const draft = parseExperience({ url, waitForCompletion: wait })

  return (
    <div className="osbe-global-rail cursor-default shadow-none">
      <span className="osbe-global-icon">
        <Globe2 />
      </span>
      <span className="min-w-0 flex-1">
        <span className="osbe-global-title">Blocked page</span>
        <span className="osbe-global-copy truncate">
          {value
            ? value.url === STOIC
              ? "Stoic · A quote on every visit"
              : new URL(value.url).hostname
            : "Default · Show the matched rule and dashboard link"}
        </span>
      </span>
      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (next) {
            setCustom(!!value)
            setUrl(value?.url ?? "")
            setWait(value?.waitForCompletion ?? false)
            setPreview("off")
          }
          setOpen(next)
        }}>
        <DialogTrigger asChild>
          <Button disabled={disabled} variant="outline">
            Customize
          </Button>
        </DialogTrigger>
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Blocked page</DialogTitle>
            <DialogDescription>
              Choose what appears on every blocked visit. Your rules stay
              active.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="page"
                checked={!custom}
                onChange={() => setCustom(false)}
              />
              Default OSBE page
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="page"
                checked={custom}
                onChange={() => setCustom(true)}
              />
              Custom URL
            </label>
            <Button
              variant="outline"
              onClick={() => {
                setCustom(true)
                setUrl(STOIC)
                setWait(true)
                setPreview("off")
              }}>
              Use Stoic · Quotes and landscapes
            </Button>
            {custom && (
              <>
                <Input
                  aria-label="Custom URL"
                  type="url"
                  placeholder="https://example.com/"
                  value={url}
                  onChange={(event) => {
                    setUrl(event.target.value)
                    setWait(false)
                    setPreview("off")
                  }}
                />
                {url && !draft && (
                  <p role="alert">
                    Use an HTTPS URL without credentials or a localhost URL.
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Preview and blocked visits contact this site, revealing your
                  IP and visit time. OSBE sends no blocked address. Sites that
                  restrict embedding may fall back to the default page.
                </p>
                <label className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={wait}
                    onChange={(event) => setWait(event.target.checked)}
                  />
                  {draft?.url === STOIC
                    ? "Hide the dashboard link on Stoic"
                    : "Wait for activity completion to show the dashboard link"}
                </label>
                {wait && (
                  <p className="text-xs text-muted-foreground">
                    {draft?.url === STOIC
                      ? "Manage blocking from the extension toolbar."
                      : "For pages that send osbe:activity-complete. The toolbar remains available."}
                  </p>
                )}
                {draft && preview === "active" && (
                  <ExperienceFrame
                    preview
                    value={draft}
                    onFailure={() => setPreview("failed")}
                  />
                )}
                {preview === "failed" && (
                  <p role="alert">
                    This site couldn’t load here. Try another URL.
                  </p>
                )}
              </>
            )}
          </div>
          <DialogFooter>
            {custom && (
              <Button
                variant="outline"
                disabled={!draft}
                onClick={() =>
                  setPreview(preview === "active" ? "off" : "active")
                }>
                {preview === "active" ? "Hide preview" : "Preview"}
              </Button>
            )}
            <Button
              disabled={custom && (!draft || preview === "failed")}
              onClick={async () => {
                await onSave(custom ? draft : undefined)
                setOpen(false)
              }}>
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
