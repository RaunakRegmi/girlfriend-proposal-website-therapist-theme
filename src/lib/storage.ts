const PREFIX = 'drfile:'

export const storage = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(PREFIX + key)
    } catch {
      return null
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(PREFIX + key, value)
    } catch {
      /* private mode etc. — fine, state just won't persist */
    }
  },
  clearAll() {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(PREFIX))
        .forEach((k) => localStorage.removeItem(k))
    } catch {
      /* ignore */
    }
  },
}

/** Visit the site with ?reset to clear saved progress (handy while testing). */
export function handleResetParam() {
  const url = new URL(window.location.href)
  if (url.searchParams.has('reset')) {
    storage.clearAll()
    url.searchParams.delete('reset')
    window.history.replaceState(null, '', url.pathname + url.search + url.hash)
  }
}
