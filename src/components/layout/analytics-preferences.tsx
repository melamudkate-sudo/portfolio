import { useEffect, useRef, useState } from 'react'
import { Shield } from 'lucide-react'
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
    <Shield className="analytics-icon" size={18} aria-hidden="true" />
    <div>
      <h2 id="analytics-title">{ru ? 'Аналитика сайта' : 'Site analytics'}</h2>
      <p>{ru ? 'Если разрешить аналитику, Яндекс Метрика покажет, какие кейсы читают и как часто открывают резюме. Без аналитики сайт работает так же.' : 'With your permission, Yandex Metrica helps me see which case studies and résumé links are opened. The site works the same without analytics.'}</p>
      {open && choice && <p className="analytics-status">{choice === 'allow' ? (ru ? 'Сейчас аналитика включена.' : 'Analytics is currently on.') : (ru ? 'Сейчас аналитика выключена.' : 'Analytics is currently off.')}</p>}
      <a href={ru ? '/privacy.html' : '/privacy-en.html'}>{ru ? 'Политика обработки данных' : 'Privacy policy'}</a>
    </div>
    <div className="analytics-actions">
      <button type="button" className="hr-button" onClick={() => choose('deny')}>{ru ? 'Отказаться' : 'Decline'}</button>
      <button type="button" className="hr-button" onClick={() => choose('allow')}>{ru ? 'Разрешить аналитику' : 'Allow analytics'}</button>
      {open && choice && <button type="button" className="analytics-dismiss" onClick={onClose}>{ru ? 'Закрыть' : 'Close'}</button>}
    </div>
  </section>
}
