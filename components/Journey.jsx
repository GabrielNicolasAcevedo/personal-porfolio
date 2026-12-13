"use client";

import { useLanguage } from "@/components/language/LanguageProvider";


const Journey = () => {
    const { t } = useLanguage();

    const categoryLabels = {
        development: t.about.journey.category.development,
        experience: t.about.journey.category.experience,
        education: t.about.journey.category.education,
    };
    return (
        <div className='flex  flex-col'>
            <h2 className='h2 mb-8'>{t.about.journey.title1}<span className='text-accent'>{t.about.journey.title2}</span></h2>
            {t.about.journey.entries.map((item) => {
                return (
                    <div key={`${item.years}-${item.role}`} className='flex items-center gap-6 sm:gap-10'>
                        {/** Timeline */}
                        <div className='flex flex-col items-center'>
                            <div className='w-3 h-3 shrink-0 bg-accent rounded-full' />
                            <div className='w-[1px] h-[180px] bg-white/10' />
                        </div>

                        {/** Info */}
                        <div className='pb-10 min-w-0'>
                            <p className='mb-6 text-sm sm:text-base text-white/50'>
                                {item.years}
                            </p>

                            <h4 className='h4 mb-2'>{item.role}</h4>

                            <p className='text-base text-white/50'>
                                {item.institution}
                            </p>
                            <p className='inline-block mt-3 tex-xs text-accent'>
                                {categoryLabels[item.category]}
                            </p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Journey