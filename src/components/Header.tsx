import React from 'react'
import { getImageUrl } from "@/utility"
import { useLanguage } from '@/language'

const Header: React.FC = () => {
    const { t } = useLanguage()

    return (
        <header className="flex justify-between items-center p-6 border-lime-400 border-b">
            <img src={getImageUrl("cv-image.png")} alt={t({ it: "immagine cv", en: "cv picture" })} className='max-w-[220px] hidden sm:inline-block'/>
            <div className="uppercase text-6xl text-center sm:text-right tracking-wider mx-auto sm:m-0">
                <div>
                    <div className='font-thin mb-2'>marilisa <span className='font-normal'>moio</span></div>
                    <div className='font-thin text-2xl'>jr. fullstack developer</div>
                </div>
            </div>
        </header>
    )
}

export default Header
