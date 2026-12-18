const en = {
    nav: {
        home: "Home",
        about: "About",
        services: "Services",
        work: "Work",
        contact: "Contact",
    },

    common: {
        downloadCV: "Download CV",
    },

    home: {
        greeting: "Hi! I'm Gabriel,",
        roles: ["Web Developer", "Web Designer"],
        description:
            "Aspiring Full Stack Developer, passionate about learning, building, and turning ideas into reality. Always growing, always pushing forward, and never giving up.",
        cta: "Let's talk.",
    },
    about: {
        eyebrow: "About me",
        title: "Gabriel",
        description:
            "I'm a passionate developer who believes in continuous learning and growth. I enjoy turning ideas into functional, meaningful digital experiences, solving problems, and challenging myself with every project. I'm constantly improving my skills, building real-world applications, and working towards becoming a better developer every day.",

        stats: {
            years: "Years ",
            experience: "Experience",
            clients: "Clients ",
            worldwide: "Worldwide"
        },

        approach: [
            {
                name: "Problem Solver",
                message:
                    "I enjoy turning complex problems into simple, practical solutions. I focus on understanding the problem before jumping into code.",
            },
            {
                name: "Continuous Learner",
                message:
                    "I'm committed to continuous learning. Every project is an opportunity to improve my technical skills and write better, more maintainable code.",
            },
            {
                name: "User-Focused Developer",
                message:
                    "I believe good development goes beyond making things work. I care about clean interfaces, responsive layouts, accessibility, and user experience.",
            },
            {
                name: "Growth Mindset",
                message:
                    "I take ownership of my work, embrace challenges, and see debugging as part of the learning process. I'm always looking for ways to improve.",
            },
        ],

        info: {
            availability: "Availability",
            openToOpportunities: "Open to Opportunities",
            email: "Email",
            phone: "Phone",
            location: "Location",
            address: "Rosario, Argentina",
        },

        journey: {
            title1: "Education & ",
            title2: "Experience",
            category: {
                development: "Development",
                experience: "Experience",
                education: "Education",
            },
            entries: [
                {
                    years: "2025 – Present",
                    role: "Full-Stack JavaScript Development",
                    institution: "Independent Learning & Projects",
                    category: "development",
                },
                {
                    years: "Jul 2022 – Feb 2024",
                    role: "Business & Integration Associate",
                    institution: "Accenture",
                    category: "experience",
                },
                {
                    years: "2021 – 2022",
                    role: "Testing Engineer",
                    institution: "RWS Moravia",
                    category: "experience",
                },
                {
                    years: "2018 – 2021",
                    role: "Software Development Studies",
                    institution: "Instituto Belgrano",
                    category: "education",
                },
            ],
        },

        skills: {
            title1: "My ",
            title2: "Skills",
        },
    },
    services: {
        heading: {
            first: "Custom",
            highlight: "Web Solutions",
            last: "to Boost Your Business",
        },
        button: "All Services",
        items: [
            "Website Interface Design",
            "Frontend Development",
            "Backend Development",
            "Search Engine Optimization",
        ],
    },
    work: {
        heading: {
            first: "My",
            highlight: "Work",
        },
        categories: {
            frontend: "Frontend",
            fullstack: "Full Stack",
            uiux: "UI/UX Design",
            branding: "Branding",
        },
        technologies: "Technologies Used",
        liveProject: "Live Project",
        sourceCode: "Source Code",
        projects: [
            {
                id: 1,
                category: "frontend",
                title: "AceGym — Fitness & Gym Landing Page",
                description:
                    "Modern, responsive landing page built with Next.js, TypeScript, and Tailwind CSS. Features smooth scroll navigation, interactive Swiper carousels for classes, pricing tiers, and testimonials, scroll-triggered Motion animations, and direct WhatsApp conversion.",
                image: "/assets/work/ace-gym-thumb.jpg",
                link: "https://ace-gym-nine.vercel.app/",
                github: "https://github.com/GabrielNicolasAcevedo/ace-gym",
                tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Swiper"],
            },
            {
                id: 2,
                category: "fullstack",
                title: "Delivery Fisherton — Full-Stack E-Commerce & Delivery Platform",
                description:
                    "End-to-end grocery e-commerce and delivery web application built with React, TypeScript, Node.js, Express, and PostgreSQL. Features Mercado Pago checkout integration, live order tracking map, automated email workflows with Inngest & Brevo, and dedicated admin and delivery rider dashboards.",
                image: "/assets/work/grocery-delivery-thumb.jpg",
                link: "https://market-delivery-mercadopago-7h2y.vercel.app/",
                github: "https://github.com/GabrielNicolasAcevedo/market-delivery-mercadopago",
                tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Mercado Pago"],
            },
            {
                id: 3,
                category: "frontend",
                title: "Gabriel Acevedo — Bilingual Developer Portfolio",
                description:
                    "Modern, responsive developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Shadcn UI. Features full English/Spanish internationalization with persistent language state, smooth Motion page transitions, interactive Swiper project carousels, and an integrated contact form.",
                image: "/assets/work/portfolio-thumb.jpg",
                link: "https://personal-porfolio-ruddy-ten.vercel.app/",
                github: "https://github.com/GabrielNicolasAcevedo/personal-porfolio",
                tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Shadcn UI"],
            },

        ],
        contact: {
            heading: {
                first: "Get in",
                highlight: "Touch",
            },
            description: [
                "I believe great technology starts with understanding people and their businesses.",
                "I help entrepreneurs turn ideas into modern digital solutions that make a difference.",
                "Have a project in mind? Let's make it happen.",
            ],
            location: "Rosario, Argentina",
            form: {
                firstname: "First name",
                lastname: "Last name",
                email: "Email",
                emailPlaceholder: "name@gmail.com",
                service: "I'm interested in",
                choose: "Choose here",
                message: "Message",
                messagePlaceholder: "Write your message...",
                send: "Send Message",
                sending: "Sending...",
                success: "Your message was sent successfully!",
                error: "Unable to send your message. Please try again.",
            },
            services: {
                uiux: "Landing Page",
                webdev: "Web Development",
                ecommerce: "E-Commerce",
            },
            copy: {
                phone: "Copy phone",
                email: "Copy email",
                copied: "Copied successfully!",
            },
        },
        navigation: {
            downloadCV: "Download CV",
        },
    };

    export default en;