import type { MouseEvent } from 'react'
import { readAnalyticsChoice, analyticsChoiceEvent } from './analytics-choice'

export type Goal =
  | 'projects_click'
  | 'project_video_system'
  | 'project_production'
  | 'project_tender'
  | 'project_erp_calendar'
  | 'project_partner_site'
  | 'resume_download'
  | 'resume_open'
  | 'contacts_open'
  | 'contact_telegram'
  | 'contact_email'
  | 'contact_whatsapp'
  | 'projects_view'
  | 'contacts_view'

type Metrika = {
  (counter: number, method: 'init', options: Record<string, unknown>): void
  (counter: number, method: 'hit', url: string, options: Record<string, unknown>): void
  (counter: number, method: 'destruct'): void
  (counter: number, method: 'reachGoal', goal: Goal, params?: Record<string, unknown>, callback?: () => void): void
  a?: IArguments[]
  l?: number
}

declare global {
  interface Window { ym?: Metrika }
}

const counter = 113423608
const entryUrl = window.location.href
let started = false
let paused = false
let script: HTMLScriptElement | undefined

export function startMetrika() {
  if (started || readAnalyticsChoice() !== 'allow') return
  // A denied, then enabled visit can safely start a clean counter on the next page load.
  if (paused) { window.location.reload(); return }
  started = true
  const queue: Metrika = function () { (queue.a ??= []).push(arguments) }
  queue.l = Date.now()
  window.ym = queue
  const url = new URL(entryUrl)
  url.hash = ''
  for (const key of [...url.searchParams.keys()]) {
    if (!/^utm_(source|medium|campaign|content|term|id)$/i.test(key)) url.searchParams.delete(key)
  }
  let referer = ''
  if (document.referrer) {
    try { const ref = new URL(document.referrer); referer = ref.origin + ref.pathname } catch { /* Empty referrer. */ }
  }
  const tagged = [...url.searchParams.keys()].some(key => /^utm_/i.test(key))
  queue(counter, 'init', {
    ssr: true, webvisor: false, clickmap: false, trackLinks: false,
    accurateTrackBounce: true, referrer: referer, url: url.href, defer: tagged,
  })
  if (tagged) {
    queue(counter, 'hit', url.href, { referer, callback: () => {
      if (!started) return
      const current = new URL(window.location.href)
      for (const key of [...current.searchParams.keys()]) {
        if (/^utm_/i.test(key)) current.searchParams.delete(key)
      }
      window.history.replaceState(window.history.state, '', current.pathname + current.search + current.hash)
    } })
  }
  script = document.createElement('script')
  script.async = true
  script.src = 'https://mc.yandex.ru/metrika/tag.js?id=113423608'
  document.head.appendChild(script)
  window.dispatchEvent(new Event(analyticsChoiceEvent))
}

export function stopMetrika() {
  if (!started) return
  started = false
  paused = true
  const ym = window.ym
  try { ym?.(counter, 'destruct') } catch { /* Reload below starts with the new choice. */ }
  if (ym?.a) ym.a.length = 0
  script?.remove()
  delete window.ym
  // Remove site-scoped analytics cookies; third-party cookie storage is not accessible here.
  const analyticsKey = /^(_ym[_-]|yandex_metrika)/
  for (const entry of document.cookie.split(';')) {
    const name = entry.split('=')[0].trim()
    if (!analyticsKey.test(name)) continue
    for (const domain of ['', '; Domain=' + location.hostname]) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain}`
    }
  }
  for (const getStorage of [() => localStorage, () => sessionStorage]) {
    try {
      const storage = getStorage()
      for (let i = storage.length - 1; i >= 0; i--) {
        const name = storage.key(i)
        if (name && (analyticsKey.test(name) || name.startsWith(`metrika:${counter}:`))) storage.removeItem(name)
      }
    } catch { /* Storage may be restricted by the browser. */ }
  }
}

export function trackGoal(goal: Goal, callback?: () => void): boolean {
  if (!started || readAnalyticsChoice() !== 'allow' || typeof window.ym !== 'function') return false
  try {
    if (callback) window.ym(113423608, 'reachGoal', goal, {}, callback)
    else window.ym(113423608, 'reachGoal', goal)
    return true
  } catch {
    // Analytics must never prevent navigation or break the page.
    return false
  }
}

export function trackLinkGoal(event: MouseEvent<HTMLAnchorElement>, goal: Goal) {
  if (event.defaultPrevented || event.button > 1) return
  const link = event.currentTarget
  // New tabs and downloads leave this page alive to finish sending the goal.
  // Modified clicks retain the browser's native handling, including new windows.
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      (link.target && link.target !== '_self') || link.hasAttribute('download')) {
    trackGoal(goal)
    return
  }
  if (!started || readAnalyticsChoice() !== 'allow' || typeof window.ym !== 'function') return

  event.preventDefault()
  let followed = false
  const follow = () => {
    if (followed) return
    followed = true
    window.clearTimeout(timer)
    window.location.assign(link.href)
  }
  // A blocked or slow counter must not leave the link unresponsive.
  const timer = window.setTimeout(follow, 500)
  if (!trackGoal(goal, follow)) follow()
}

const viewedGoals = new Set<Goal>()

export function trackViewOnce(goal: 'projects_view' | 'contacts_view'): boolean {
  const key = `metrika:113423608:${goal}`
  if (viewedGoals.has(goal)) return true
  try {
    if (sessionStorage.getItem(key)) { viewedGoals.add(goal); return true }
  } catch { /* Use the in-memory guard when storage is unavailable. */ }
  if (!trackGoal(goal)) return false
  viewedGoals.add(goal)
  try { sessionStorage.setItem(key, '1') } catch { /* The in-memory guard still applies. */ }
  return true
}
