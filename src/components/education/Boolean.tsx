import React from 'react'
import ResumeHeadings from '@/components/ResumeHeadings'
import { useLanguage } from '@/language'

const Boolean: React.FC = () => {
    const { t } = useLanguage()

    return (
        <div>
            <ResumeHeadings
                title={t({ it: "Master full stack web developer", en: "Full Stack Web Developer Master" })}
                where={"Boolean"}
                start={t({ it: "gennaio 2024", en: "January 2024" })}
                end={t({ it: "luglio 2024", en: "July 2024" })}
            />
            {t({
                it: <>
                    <div>
                    Bootcamp svolto nell’arco di 6 mesi a regime fulltime, volto a fornire conoscenze e competenze nell’ambito della programmazione. Più nello specifico, dopo aver preso dimestichezza con i principi fondamentali di <span className='font-semibold'>HTML</span> e <span className='font-semibold'>CSS</span>, ci si è spostati su linguaggi di programmazione propriamente detti e relativi framework sia in ambito <span className='font-semibold'>front-end</span> che <span className='font-semibold'>back-end</span>, nonché sono state fornite le basi di gestione e interrogazione di database <span className='font-semibold'>SQL</span>.
                    </div>
                    <div>Tra le varie attività:</div>
                    <ul>
                        <li className='list-disc list-inside'>Realizzazione di un <a href="https://gamehoak-project.netlify.app" target="_blank" rel="noopener noreferrer" className='underline'>progetto</a> con <span className='font-semibold'>Vue</span> volto a replicare un mockup grafico di un eCommerce, con l’aggiunta in autonomia di funzionalità (es. caroselli; una wishlist e un carrello a cui poter aggiungere elementi; un countdown etc.);</li>
                        <li className='list-disc list-inside'>Realizzazione di un progetto in team, volto a simulare un’applicazione per l’ordinazione di cibo da asporto: lato <span className='font-semibold'>back-end</span>  viene fornita ai ristoratori la possibilità di gestire i propri ristoranti, con relativi menù e ordini ricevuti; lato <span className='font-semibold'>front-end</span> è invece possibile visionare i ristoranti con la possibilità di applicare anche dei filtri, inserire nel carrello i piatti, regolandone la quantità, e inviare l’ordine al ristoratore.</li>
                    </ul>
                </>,
                en: <>
                    <div>
                    Six-month full-time bootcamp aimed at providing programming knowledge and skills. After getting familiar with the fundamentals of <span className='font-semibold'>HTML</span> and <span className='font-semibold'>CSS</span>, the course moved on to actual programming languages and their frameworks, both <span className='font-semibold'>front-end</span> and <span className='font-semibold'>back-end</span>, along with the basics of managing and querying <span className='font-semibold'>SQL</span> databases.
                    </div>
                    <div>Among the activities:</div>
                    <ul>
                        <li className='list-disc list-inside'>Built a <a href="https://gamehoak-project.netlify.app" target="_blank" rel="noopener noreferrer" className='underline'>project</a> with <span className='font-semibold'>Vue</span> replicating the graphic mockup of an eCommerce site, independently adding extra features (e.g. carousels; a wishlist and a cart to add items to; a countdown etc.);</li>
                        <li className='list-disc list-inside'>Team project simulating a food delivery ordering app: on the <span className='font-semibold'>back-end</span>, restaurant owners can manage their restaurants, along with their menus and received orders; on the <span className='font-semibold'>front-end</span>, users can browse restaurants and filter them, add dishes to the cart adjusting their quantity, and send the order to the restaurant.</li>
                    </ul>
                </>
            })}
        </div>
    )
}

export default Boolean
