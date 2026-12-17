import React from 'react'
import ResumeHeadings from '@/components/ResumeHeadings'
import { useLanguage } from '@/language'

const EducationDegree: React.FC = () => {
    const { t } = useLanguage()

    return (
        <div>
            <ResumeHeadings
                title={t({ it: "Laurea triennale in scienze dell’educazione della formazione", en: "Bachelor’s degree in Education and Training Sciences" })}
                where={"Università Cusano"}
                start={t({ it: "settembre 2020", en: "September 2020" })}
                end={t({ it: "ottobre 2023", en: "October 2023" })}
            />
            {t({
                it: <>
                    <div>Corso di laurea incentrato principalmente su argomenti pedagogici e didattici, con incisi di carattere psicologico, antropologico e sociologico.</div>
                    <div>Tesi: <em>Educazione, formazione e Videogames: verso un protocollo di analisi.</em></div>
                    <div>Voto: 110L</div>
                </>,
                en: <>
                    <div>Degree course mainly focused on pedagogical and educational topics, with elements of psychology, anthropology and sociology.</div>
                    <div>Thesis: <em>Educazione, formazione e Videogames: verso un protocollo di analisi</em> [Education, training and video games: towards an analysis protocol]</div>
                    <div>Grade: 110/110 cum laude</div>
                </>
            })}
        </div>
    )
}

export default EducationDegree
