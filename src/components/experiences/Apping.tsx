
import React from 'react'
import ResumeHeadings from '@/components/ResumeHeadings'
import { useLanguage } from '@/language'

const Apping: React.FC = () => {
    const { t } = useLanguage()

    return (
        <div>
            <ResumeHeadings
                title={"Jr. Web Developer"}
                where={"Apping s.r.l."}
                start={t({ it: "aprile 2025", en: "April 2025" })}
                end={t({ it: "luglio 2026", en: "July 2026" })}
            />
            <p>
                {t({
                    it: <>In questo ruolo mi sono occupata principalmente dello sviluppo di soluzioni custom su Sales2APP, un CRM in <span className='font-semibold'>PHP</span> e <span className='font-semibold'>MariaDB</span>. Ho sviluppato nuove funzionalità su <span className='font-semibold'>richiesta dei clienti</span>, curato la manutenzione e il <span className='font-semibold'>refactoring</span>, lavorato sull'<span className='font-semibold'>ottimizzazione delle performance</span> sia lato applicativo che database e sviluppato gli <span className='font-semibold'>endpoint API</span> a supporto della nuova applicazione mobile.</>,
                    en: <>In this role I mainly developed custom solutions on Sales2APP, a CRM built with <span className='font-semibold'>PHP</span> and <span className='font-semibold'>MariaDB</span>. I developed new features based on <span className='font-semibold'>client requests</span>, handled maintenance and <span className='font-semibold'>refactoring</span>, worked on <span className='font-semibold'>performance optimization</span> at both application and database level, and built the <span className='font-semibold'>API endpoints</span> supporting the new mobile app.</>
                })}
            </p>
        </div>
    )
}

export default Apping
