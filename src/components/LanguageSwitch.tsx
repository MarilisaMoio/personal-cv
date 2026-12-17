import React from 'react'
import { useLanguage, Lang } from '@/language'

const languages: Lang[] = ['it', 'en']

const LanguageSwitch: React.FC = () => {
    const { lang, setLang } = useLanguage()

    return (
        <div className='m-auto max-w-[22cm] flex justify-end pt-4 print:hidden'>
            <div role='group' aria-label='Language' className='inline-flex rounded-full border border-lime-400 bg-stone-50 p-0.5 text-sm shadow-sm'>
                {languages.map((l) => (
                    <button
                        key={l}
                        onClick={() => setLang(l)}
                        aria-pressed={lang === l}
                        className={`px-3 py-1 rounded-full uppercase transition-colors ${lang === l ? 'bg-lime-300 font-semibold' : 'opacity-60 hover:opacity-100'}`}
                    >
                        {l}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default LanguageSwitch
