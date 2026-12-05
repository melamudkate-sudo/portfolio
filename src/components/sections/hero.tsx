import { ArrowDown, ArrowUpRight, FileText, Send, Sparkles } from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import { CONTACTS, getResumeUrl } from '@/lib/profile'
import { trackGoal, trackLinkGoal } from '@/lib/metrika'

export function Hero() {
  const { language } = useLanguage()
  const ru = language === 'ru'
  const resumeUrl = getResumeUrl(language)
  return <section id="top" className="hr-hero" aria-labelledby="hero-title">
    <div className="hero-grid-background" aria-hidden="true" />
    <div className="hr-container hero-layout">
      <div className="hero-identity"><p className="hero-position"><span aria-hidden="true" />{ru ? 'Управление проектами' : 'Project management'}</p><h1 id="hero-title">{ru ? 'Екатерина' : 'Ekaterina'}<br /><span>{ru ? 'Меламуд' : 'Melamud'}</span></h1></div>
      <div className="hero-portrait"><figure className="portrait-polaroid"><img src={`${import.meta.env.BASE_URL}images/ekaterina-portrait.webp`} alt={ru ? 'Екатерина Меламуд' : 'Ekaterina Melamud'} width="1122" height="1402" fetchPriority="high" /><figcaption>{ru ? 'Екатерина Меламуд' : 'Ekaterina Melamud'}<span aria-hidden="true">↗</span></figcaption></figure><span className="portrait-spark" aria-hidden="true"><Sparkles size={22} /></span></div>
      <div className="hero-copy">
        <p className="hero-lead">{ru ? 'Руководитель проектов в дизайне, контенте и e-commerce' : 'Project Manager for design, content and e-commerce'}</p>
        <p className="hero-description">{ru ? 'В DEMIAND вела до пяти проектов одновременно и выстроила спринты для двух команд. Управляла сроками, загрузкой и работой подрядчиков: от постановки задачи до сдачи результата.' : 'At DEMIAND, I led up to five projects at a time and introduced sprints for two teams. I managed timelines, team capacity and contractors, from the brief to delivery.'}</p>
        <div className="hr-actions">
          <a className="hr-button hr-button-primary" href="#work" onClick={() => trackGoal('projects_click')}>{ru ? 'Смотреть кейсы' : 'View case studies'}<ArrowUpRight size={19} aria-hidden="true" /></a>
          <a className="hr-button hr-button-ghost" href={CONTACTS.telegram} target="_blank" rel="noreferrer" onClick={event => trackLinkGoal(event, 'contact_telegram')} onAuxClick={event => trackLinkGoal(event, 'contact_telegram')}>{ru ? 'Написать в Telegram' : 'Message on Telegram'}<Send size={17} aria-hidden="true" /></a>
        </div>
        <a className="hero-resume-link" href={resumeUrl || '#resume'} target={resumeUrl ? '_blank' : undefined} rel={resumeUrl ? 'noreferrer' : undefined} onClick={event => { if (resumeUrl) trackLinkGoal(event, 'resume_open') }} onAuxClick={event => { if (resumeUrl) trackLinkGoal(event, 'resume_open') }}><FileText size={17} aria-hidden="true" />{ru ? 'Открыть резюме в PDF' : 'Open résumé as PDF'}</a>
      </div>
    </div>
    <div className="hr-container hero-bottom"><p><span className="status-dot" />{ru ? 'Открыта к предложениям о работе' : 'Open to job opportunities'}</p><a href="#work">{ru ? 'Избранные проекты' : 'Selected projects'}<ArrowDown size={16} aria-hidden="true" /></a></div>
  </section>
}
