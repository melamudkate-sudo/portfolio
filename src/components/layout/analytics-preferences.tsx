import { useEffect, useRef, useState } from 'react'
import { Cookie } from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import { onAnalyticsChoiceChanged, readAnalyticsChoice, saveAnalyticsChoice, type AnalyticsChoice } from '@/lib/analytics-choice'
import { startMetrika, stopMetrika } from '@/lib/metrika'

export function AnalyticsPreferences({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { language } = useLanguage()
  const ru = language === 'ru'
  const [choice, setChoice] = useState(readAnalyticsChoice)
  const panel = useRef<HTMLElement>(null)

  useEffect(() => {
    startMetrika()
    return onAnalyticsChoiceChanged(next => {
      setChoice(next)
      if (next === 'allow') startMetrika()
      else stopMetrika()
    })
  }, [])

  useEffect(() => {
    if (open) panel.current?.focus({ preventScroll: true })
  }, [open])

  function choose(next: AnalyticsChoice) {
    const wasAllowed = readAnalyticsChoice() === 'allow'
    const saved = saveAnalyticsChoice(next)
    setChoice(next)
    if (next === 'allow') startMetrika()
    else {
      stopMetrika()
      if (wasAllowed && saved) {
        // Fresh page disposes any vendor timers; only if the deny choice can persist.
        window.location.reload()
        return
      }
    }
    onClose()
  }

  if (choice && !open) return null
  return <section ref={panel} tabIndex={-1} aria-labelledby="analytics-title" className="analytics-panel"
    onKeyDown={event => { if (event.key === 'Escape' && open && choice) onClose() }}>
    <div className="analytics-heading">
      <Cookie className="analytics-icon" size={16} aria-hidden="true" />
      <h2 id="analytics-title">{ru ? 'Аналитические cookies' : 'Analytics cookies'}</h2>
      <a href={ru ? '/privacy.html' : '/privacy-en.html'}
        aria-label={ru ? 'Подробнее: политика обработки данных' : 'Learn more: privacy policy'}>
        {ru ? 'Подробнее' : 'Learn more'}
      </a>
    </div>
    <p>{ru ? 'Cookies Яндекс Метрики для статистики.' : 'Yandex Metrica cookies for visit statistics.'}</p>
    {open && choice && <p className="analytics-status">{choice === 'allow' ? (ru ? 'Сейчас аналитика включена.' : 'Analytics is currently on.') : (ru ? 'Сейчас аналитика выключена.' : 'Analytics is currently off.')}</p>}
    <div className="analytics-actions">
      <button type="button" className="hr-button" onClick={() => choose('deny')}>{ru ? 'Отказаться' : 'Decline'}</button>
      <button type="button" className="hr-button" onClick={() => choose('allow')}>{ru ? 'Разрешить аналитику' : 'Allow analytics'}</button>
      {open && choice && <button type="button" className="analytics-dismiss" onClick={onClose}>{ru ? 'Закрыть' : 'Close'}</button>}
    </div>
  </section>
}
