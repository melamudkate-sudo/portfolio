import type { Language } from '@/hooks/use-language'

export const CONTACTS = {
  email: 'melamudkate@gmail.com',
  telegram: 'https://t.me/aggesiya',
  whatsapp: 'https://wa.me/79852489939',
  phone: '+7 985 248-99-39',
}

// A new PDF gets a fresh URL so that browsers do not reuse an older copy.
declare const __RESUME_RU_REVISION__: string | null
declare const __RESUME_EN_REVISION__: string | null

export function getResumeUrl(language: Language): string | undefined {
  const isEnglish = language === 'en'
  const revision = isEnglish ? __RESUME_EN_REVISION__ : __RESUME_RU_REVISION__
  if (!revision) return undefined

  const filename = isEnglish ? 'resume-en.pdf' : 'resume.pdf'
  return `${import.meta.env.BASE_URL}${filename}?v=${revision}`
}
