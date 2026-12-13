"use client";

import { useLanguage } from "@/components/language/LanguageProvider";

import {
    RiReactjsFill,
    RiNextjsFill,
    RiHtml5Fill,
    RiCss3Fill,
    RiTailwindCssFill,
    RiNodejsFill
} from 'react-icons/ri'

import {
    Tooltip,
    TooltipTrigger,
    TooltipContent,
    TooltipProvider
} from '@/components/ui/tooltip'

const skills = [
    {
        icon: <RiReactjsFill />,
        name: "React.js"
    },
    {
        icon: <RiNextjsFill />,
        name: "Next.js"
    },
    {
        icon: <RiHtml5Fill />,
        name: "HTML5"
    },
    {
        icon: <RiCss3Fill />,
        name: "CSS3"
    },
    {
        icon: <RiTailwindCssFill />,
        name: "Tailwind Css"
    },
    {
        icon: <RiNodejsFill />,
        name: "Node.js"
    },
];

const Skills = () => {

    const { t } = useLanguage();

    return (
        <div>
            <h2 className='h2 mb-8'>{t.about.skills.title1} <span className='text-accent'>{t.about.skills.title2}</span></h2>
            <div className='flex flex-wrap gap-6 max-w-sm xl:max-w-none'>
                {skills.map((skill, index) => {
                    return (
                        <TooltipProvider key={index}>
                            <Tooltip>
                                <TooltipTrigger className="w-16 h-16 rounded-full bg-tertiary/70 flex items-center justify-center group">
                                    <div className='text-3xl group-hover:text-accent transition-all duration-300'>{skill.icon}</div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className='text-lg'>{skill.name}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    )
                })}
            </div>
        </div>
    )
}

export default Skills