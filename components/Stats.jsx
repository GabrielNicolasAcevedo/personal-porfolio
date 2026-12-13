"use client";

import { useLanguage } from "@/components/language/LanguageProvider";
import CountUp from 'react-countup'

const Stats = () => {

    const { t } = useLanguage();

    return (
        <div className='flex flex-row xl:items-center gap-8 xl:gap-12'>
            <div className='flex gap-4'>
                <div className='text-5xl font-bold text-accent flex'>
                    <CountUp end={4} duration={5} delay={2} className='block w-[30px]' />
                    <div>+</div>
                </div>
                <span>{t.about.stats.years}<br />{t.about.stats.experience}</span>
            </div>

            <div className='flex gap-4'>
                <div className='text-5xl font-bold text-accent flex'>
                    <CountUp end={6} duration={5} delay={2} className='block w-[30px]' />
                </div>
                <span>{t.about.stats.clients}<br />{t.about.stats.worldwide}</span>
            </div>
        </div>
    )
}

export default Stats