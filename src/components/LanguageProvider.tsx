import React, { useEffect, useState } from 'react'
import { LanguageContext, Lang } from '@/language'

interface Props {
    children: React.ReactNode
}

const isLang = (value: string | null): value is Lang => value === 'it' || value === 'en'

// priority: ?lang= in the URL, then the last choice saved, then italian
const getInitialLang = (): Lang => {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (isLang(fromUrl)) return fromUrl
    const saved = localStorage.getItem('lang')
    return isLang(saved) ? saved : 'it'
}

const LanguageProvider: React.FC<Props> = ({ children }) => {
    const [lang, setLang] = useState<Lang>(getInitialLang)

    useEffect(() => {
        localStorage.setItem('lang', lang)
        document.documentElement.lang = lang

        // keep the URL in sync, so the current address is always shareable
        const url = new URL(window.location.href)
        url.searchParams.set('lang', lang)
        window.history.replaceState(null, '', url)
    }, [lang])

    return (
        <LanguageContext.Provider value={{ lang, setLang }}>
            {children}
        </LanguageContext.Provider>
    )
}

export default LanguageProvider
