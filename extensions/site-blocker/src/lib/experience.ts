import type { Experience } from "./types"

export function parseExperience(
  value?: Partial<Experience>
): Experience | undefined {
  if (typeof value?.url !== "string") return
  try {
    const url = new URL(value.url)
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
    if (url.username || url.password) return
    if (url.protocol !== "https:" && !(local && url.protocol === "http:"))
      return
    return {
      url: url.href,
      waitForCompletion: value.waitForCompletion === true
    }
  } catch {
    return
  }
}
