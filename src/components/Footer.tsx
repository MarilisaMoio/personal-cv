import React from 'react'
import { useLanguage } from '@/language'

const Footer: React.FC = () => {
    const { t } = useLanguage()

    return (
        <div className='p-2 text-center text-sm font-extralight'>
            {t({
                it: "Autorizzo il trattamento dei dati personali presenti nel CV ai sensi del D. Lgs. 2018/101 e del GDPR (Regolamento UE 2016/679).",
                en: "I authorize the processing of the personal data contained in this CV pursuant to Legislative Decree 2018/101 and the GDPR (EU Regulation 2016/679)."
            })}
            <div className='font-thin text-xs opacity-0 hover:opacity-50'>"I am about to do something very bold in this job that I’ve never done before: try." — Jim Halpert</div>
        </div>
    )
}

export default Footer
