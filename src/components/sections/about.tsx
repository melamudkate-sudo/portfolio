import { GraduationCap, Layers, ShoppingBag } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { useLanguage } from '@/hooks/use-language'

export function About() {
  const { language } = useLanguage()
  const ru = language === 'ru'
  return <section id="about" className="hr-section hr-about" aria-labelledby="about-title"><div className="hr-container"><Reveal>
    <header className="about-heading"><h2 className="section-title" id="about-title">{ru ? 'Обо мне' : 'About me'}</h2><p>{ru ? 'Мне нравится разбираться в сложных задачах и видеть, как решение начинает работать для команды.' : 'I enjoy working through complex problems and seeing a solution start working for the team.'}</p></header>
    <div className="about-columns"><article><GraduationCap size={24} aria-hidden="true" /><h3>{ru ? 'Работа и образование' : 'Work and education'}</h3><p>{ru ? <>Я на 3 курсе РАНХиГС. В <strong>DEMIAND</strong>, российском бренде кухонной техники, вела проекты, выстраивала процессы и разрабатывала внутренние инструменты. Период работы: сентябрь 2025 — ноябрь 2026.</> : <>I’m a third-year RANEPA student. From September 2025 to November 2026, I managed projects, improved processes and built internal tools at <strong>DEMIAND</strong>, a Russian kitchen appliance brand.</>}</p></article><article><Layers size={24} aria-hidden="true" /><h3>{ru ? 'Проекты и процессы' : 'Projects and processes'}</h3><p>{ru ? <>В роли бизнес-ассистента отвечала за <strong>проектную работу отдела</strong>: спринты, загрузку команды, сроки и внутренние инструменты. Работала с командами дизайна, контента, продукта и IT, а также с подрядчиками.</> : <>As a business assistant, I was responsible for <strong>project delivery in the department</strong>: sprints, team capacity, deadlines and internal tools. I worked with design, content, product, IT and contractors.</>}</p></article><article><ShoppingBag size={24} aria-hidden="true" /><h3>{ru ? 'Управление работой e-commerce' : 'E-commerce team operations'}</h3><p>{ru ? <>С нуля выстроила работу по Agile. Выполняла функции <strong>Scrum Master</strong>, разбирала задачи и уточняла приоритеты. </> : <>Built an Agile way of working from scratch. I performed <strong>Scrum Master duties</strong> and clarified tasks and priorities.</>}</p></article></div>
  </Reveal></div></section>
}
