
import React from 'react'
import ResumeHeadings from '@/components/ResumeHeadings'
import { useLanguage } from '@/language'

const AppingTrainee: React.FC = () => {
    const { t } = useLanguage()

    return (
        <div>
            <ResumeHeadings
                title={"Jr. Web Developer trainee"}
                where={"Apping s.r.l."}
                start={t({ it: "ottobre 2024", en: "October 2024" })}
                end={t({ it: "aprile 2025", en: "April 2025" })}
            />
        </div>
    )
}

export default AppingTrainee
