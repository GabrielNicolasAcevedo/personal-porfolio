import React from 'react'

const journey = [
    {
        years: "2025 – Present",
        role: "Full-Stack JavaScript Development",
        institution: "Independent Learning & Projects",
        category: "Development",
    },
    {
        years: "Jul 2022 – Feb 2024",
        role: "Business & Integration Associate",
        institution: "Accenture",
        category: "Experience",
    },
    {
        years: "2021 – 2022",
        role: "Testing Engineer",
        institution: "RWS Moravia",
        category: "Experience",
    },
    {
        years: "2018 – 2021",
        role: "Software Development Studies",
        institution: "Instituto Belgrano",
        category: "Education",
    },
];

const Journey = () => {
    return (
        <div className='flex  flex-col'>
            <h2 className='h2 mb-8'>Education & <span className='text-accent'>Experience</span></h2>
            {journey.map((item, index) => {
                return (
                    <div key={index} className='flex items-center gap-6 sm:gap-10'>
                        {/** Timeline */}
                        <div className='flex flex-col items-center'>
                            <div className='w-3 h-3 shrink-0 bg-accent rounded-full'/ >
                            <div className='w-[1px] h-[180px] bg-white/10'/>
                        </div>

                        {/** Info */}
                        <div className='pb-10 min-w-0'>
                            <p className='mb-6 text-sm sm:text-base text-white/50'>{item.years}</p>
                            <h4 className='h4 mb-2'>{item.role}</h4>
                            <p className='text-base text-white/50'>{item.institution}</p>
                            <p className='inline-block mt-3 tex-xs text-accent'>{item.category}</p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Journey