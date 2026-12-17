import { createContext, useContext } from 'react'

export type Lang = 'it' | 'en'

export type Translated<T> = { it: T, en: T }

interface LanguageContextValue {
    lang: Lang
    setLang: (lang: Lang) => void
}

export const LanguageContext = createContext<LanguageContextValue>({
    lang: 'it',
    setLang: () => {}
})

export const useLanguage = () => {
    const { lang, setLang } = useContext(LanguageContext)
    // picks the version matching the current language; works for strings and JSX alike
    const t = <T,>(value: Translated<T>) => value[lang]
    return { lang, setLang, t }
}
