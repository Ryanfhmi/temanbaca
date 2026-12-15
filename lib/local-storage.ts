/** Small flags only. Storage can be blocked (private mode, disabled cookies), so every access is guarded. */

export function readFlag(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeFlag(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Without storage the flag simply is not remembered.
  }
}

export function removeFlag(key: string): void {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Nothing was stored, so there is nothing to remove.
  }
}
