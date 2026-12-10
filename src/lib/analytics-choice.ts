const key = 'aggesiya-analytics-v1'
export const analyticsChoiceEvent = 'aggesiya:analytics-choice'
export type AnalyticsChoice = 'allow' | 'deny'
let currentChoice: AnalyticsChoice | null = null

function fromStorage(value: string | null): AnalyticsChoice | null {
  return value === 'allow' || value === 'deny' ? value : null
}

export function readAnalyticsChoice(): AnalyticsChoice | null {
  if (currentChoice) return currentChoice
  try { return fromStorage(localStorage.getItem(key)) } catch { return null }
}

export function saveAnalyticsChoice(choice: AnalyticsChoice) {
  currentChoice = choice
  try { localStorage.setItem(key, choice); return true } catch { return false }
}

export function onAnalyticsChoiceChanged(callback: (choice: AnalyticsChoice | null) => void) {
  function onStorage(event: StorageEvent) {
    if (event.key !== key && event.key !== null) return
    currentChoice = fromStorage(event.newValue)
    callback(currentChoice)
  }
  window.addEventListener('storage', onStorage)
  return () => window.removeEventListener('storage', onStorage)
}
