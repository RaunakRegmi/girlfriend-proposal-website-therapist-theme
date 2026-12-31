/** Parse "YYYY-MM-DD" as a local calendar date (no UTC shift). */
export function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function formatLong(iso: string): string {
  return parseLocalDate(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export function formatShort(iso: string): string {
  return parseLocalDate(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/** Calendar difference between two dates, as years / months / days. */
export function calendarDiff(fromIso: string, toIso: string) {
  let a = parseLocalDate(fromIso)
  let b = parseLocalDate(toIso)
  if (a > b) [a, b] = [b, a]
  let years = b.getFullYear() - a.getFullYear()
  let months = b.getMonth() - a.getMonth()
  let days = b.getDate() - a.getDate()
  if (days < 0) {
    months -= 1
    // days in the month before b's month
    days += new Date(b.getFullYear(), b.getMonth(), 0).getDate()
  }
  if (months < 0) {
    years -= 1
    months += 12
  }
  return { years, months, days }
}

export function isToday(iso: string): boolean {
  const d = parseLocalDate(iso)
  const now = new Date()
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()
}
