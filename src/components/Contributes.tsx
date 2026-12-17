import React from 'react'
import { useLanguage } from '@/language'

const Contributes: React.FC = () => {
    const { t } = useLanguage()

    return (
        <div>
            <ul className='list-disc list-inside'>
                {t({
                    it: <li>Partecipazione alla revisione del libro <span className='italic font-semibold'>React: la libreria per costruire interfacce utente</span> di Simone Gentili, per quanto riguarda i capitoli <span className='italic'>&lt;JavaScript /&gt;</span> e <span className='italic'>&lt;Testing /&gt;</span>;</li>,
                    en: <li>Took part in the review of the book <span className='italic font-semibold'>React: la libreria per costruire interfacce utente</span> by Simone Gentili, specifically the chapters <span className='italic'>&lt;JavaScript /&gt;</span> and <span className='italic'>&lt;Testing /&gt;</span>;</li>
                })}
            </ul>
        </div>
    )
}

export default Contributes
