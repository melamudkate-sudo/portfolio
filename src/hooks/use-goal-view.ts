import { useEffect, useRef } from 'react'
import { trackViewOnce } from '@/lib/metrika'

import { analyticsChoiceEvent } from '@/lib/analytics-choice'

const VIEW_DWELL_MS = 900

export function useGoalView(goal: 'projects_view' | 'contacts_view') {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (!heading.current || typeof IntersectionObserver === 'undefined') return
    let visible = false
    let completed = false
    let pending: number | undefined

    function stopTimer() {
      if (pending === undefined) return
      window.clearTimeout(pending)
      pending = undefined
    }

    function checkVisibility() {
      if (completed || !visible || document.visibilityState !== 'visible') {
        stopTimer()
        return
      }
      if (pending !== undefined) return
      // Do not count headings passed during a quick scroll or anchor animation.
      pending = window.setTimeout(() => {
        pending = undefined
        if (!visible || document.visibilityState !== 'visible' || !trackViewOnce(goal)) return
        completed = true
        observer.disconnect()
      }, VIEW_DWELL_MS)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.5
      checkVisibility()
    }, { threshold: 0.5, rootMargin: '-72px 0px 0px 0px' })
    observer.observe(heading.current)
    document.addEventListener('visibilitychange', checkVisibility)
    window.addEventListener(analyticsChoiceEvent, checkVisibility)
    return () => {
      stopTimer()
      observer.disconnect()
      document.removeEventListener('visibilitychange', checkVisibility)
      window.removeEventListener(analyticsChoiceEvent, checkVisibility)
    }
  }, [goal])
  return heading
}
