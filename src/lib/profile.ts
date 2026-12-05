import type { Language } from '@/hooks/use-language'

export const CONTACTS = {
  email: 'melamudkate@gmail.com',
  telegram: 'https://t.me/aggesiya',
  whatsapp: 'https://wa.me/79852489939',
  phone: '+7 985 248-99-39',
}

// Enable each résumé link only when that language's PDF is part of the build.
declare const __HAS_RESUME__: boolean
declare const __HAS_RESUME_EN__: boolean

export function getResumeUrl(language: Language): string | undefined {
  if (language === 'en') {
    return __HAS_RESUME_EN__ ? `${import.meta.env.BASE_URL}resume-en.pdf` : undefined
  }
  return __HAS_RESUME__ ? `${import.meta.env.BASE_URL}resume.pdf` : undefined
}
