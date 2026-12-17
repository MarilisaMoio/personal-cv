import React from 'react'
import { useLanguage } from '@/language'

const AiApproach: React.FC = () => {
    const { t } = useLanguage()

    return (
        <div className='w-full'>
            <h2 className='uppercase font-bold mb-1 md:mt-5 text-center'>ai approach</h2>
            <div>
                {t({
                    it: <>Utilizzo Claude Code in <em>output-mode explanatory</em> e con vincoli sull'astrazione e sulla sinteticità del codice per mantenere il pieno controllo, garantire la leggibilità e comprendere il ragionamento dietro ogni soluzione.</>,
                    en: <>I use Claude Code in <em>explanatory output mode</em>, with constraints on code abstraction and conciseness, to keep full control, ensure readability and understand the reasoning behind every solution.</>
                })}
            </div>
        </div>
    )
}

export default AiApproach
