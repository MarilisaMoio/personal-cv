import React from 'react'
import ResumeHeadings from '@/components/ResumeHeadings'
import { useLanguage } from '@/language'

const Thrinakie: React.FC = () => {
    const { t } = useLanguage()

    return (
        <div>
            <ResumeHeadings
                title={t({ it: "Assistente di agenzia immobiliare", en: "Real Estate Agency Assistant" })}
                where={"Thrinakie Group"}
                start={t({ it: "gennaio 2019", en: "January 2019" })}
                end={t({ it: "maggio 2020", en: "May 2020" })}
            />
            <p>
                {t({
                    it: "In questo ruolo ho curato il portafoglio clienti, gestito gli annunci presenti sulle piattaforme e supportato l'agente immobiliare nelle visite.",
                    en: "In this role I managed the client portfolio, handled the listings on real estate platforms and supported the agent during property viewings."
                })}
            </p>
        </div>
    )
}

export default Thrinakie
