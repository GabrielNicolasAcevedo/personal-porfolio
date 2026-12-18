const es = {
    nav: {
        home: "Inicio",
        about: "Sobre mí",
        services: "Servicios",
        work: "Trabajo",
        contact: "Contacto",
    },

    common: {
        downloadCV: "Descargar CV",
    },

    home: {
        greeting: "¡Hola! Soy Gabriel,",
        roles: ["Desarrollador Web", "Diseñador Web"],
        description:
            "Desarrollador Full Stack en formación, apasionado por aprender, crear y transformar ideas en negocios. Siempre creciendo, avanzando y buscando nuevos desafíos.",
        cta: "Hablemos.",
    },
    about: {
        eyebrow: "Sobre mí",
        title: "Gabriel",
        description:
            "Soy un desarrollador apasionado por el aprendizaje continuo y el crecimiento profesional. Disfruto transformar ideas en experiencias digitales funcionales, resolver problemas y enfrentar nuevos desafíos en cada proyecto. Estoy constantemente mejorando mis habilidades, desarrollando aplicaciones y trabajando para convertirme en un mejor profesional cada día.",

        stats: {
            years: "Años de",
            experience: " experiencia",
            clients: "Clientes en ",
            worldwide: "todo el mundo"
        },

        approach: [
            {
                name: "Resolución de problemas",
                message:
                    "Disfruto transformar problemas complejos en soluciones simples y prácticas. Me enfoco en comprender el problema antes de comenzar a programar.",
            },
            {
                name: "Aprendizaje continuo",
                message:
                    "Estoy comprometido con el aprendizaje constante. Cada proyecto es una oportunidad para mejorar mis habilidades técnicas y escribir código más mantenible.",
            },
            {
                name: "Enfoque en el usuario",
                message:
                    "Creo que desarrollar va más allá de hacer que algo funcione. Me importan las interfaces claras, los diseños adaptables, la accesibilidad y la experiencia del usuario.",
            },
            {
                name: "Mentalidad de crecimiento",
                message:
                    "Me hago responsable de mi trabajo, acepto los desafíos y considero la depuración parte del proceso de aprendizaje. Siempre busco maneras de mejorar.",
            },
        ],

        info: {
            availability: "Disponibilidad",
            openToOpportunities: "Abierto a oportunidades",
            email: "Correo electrónico",
            phone: "Teléfono",
            location: "Ubicación",
            address: "Rosario, Argentina",
        },

        journey: {
            title1: "Educación & ",
            title2: "Experiencia",
            category: {
                development: "Desarrollo",
                experience: "Experiencia",
                education: "Educación",
            },
            entries: [
                {
                    years: "2025 – Actualidad",
                    role: "Desarrollo Full Stack con JavaScript",
                    institution: "Aprendizaje y proyectos independientes",
                    category: "development",
                },
                {
                    years: "Jul 2022 – Feb 2024",
                    role: "Asociado de Negocios e Integraciones",
                    institution: "Accenture",
                    category: "experience",
                },
                {
                    years: "2021 – 2022",
                    role: "Ingeniero de Testing",
                    institution: "RWS Moravia",
                    category: "experience",
                },
                {
                    years: "2018 – 2021",
                    role: "Estudios de Desarrollo de Software",
                    institution: "Instituto Belgrano",
                    category: "education",
                },
            ],
        },

        skills: {
            title1: "Mis ",
            title2: "Habilidades",
        },
    },
    services: {
        heading: {
            first: "Soluciones",
            highlight: "Digitales",
            last: "para impulsar tu negocio",
        },
        button: "Todos los servicios",
        items: [
            "Diseño de interfaces web",
            "Desarrollo Frontend",
            "Desarrollo Backend",
            "Optimización para motores de búsqueda",
        ],
    },
    work: {
        heading: {
            first: "Mi",
            highlight: "Trabajo",
        },
        categories: {
            frontend: "Frontend",
            fullstack: "Full Stack",
            uiux: "Diseño UI/UX",
            branding: "Identidad visual",
        },
        technologies: "Tecnologías utilizadas",
        liveProject: "Ver proyecto",
        sourceCode: "Código fuente",
        projects: [
            {
                id: 1,
                category: "frontend",
                title: "AceGym — Landing Page para Gimnasio",
                description:
                    "Landing page moderna y 100% responsiva desarrollada con Next.js, TypeScript y Tailwind CSS. Incluye navegación fluida, carruseles interactivos con Swiper para clases, planes y testimonios, animaciones con Motion y contacto directo por WhatsApp.",
                image: "/assets/work/ace-gym-thumb.jpg",
                link: "https://ace-gym-nine.vercel.app/",
                github: "https://github.com/GabrielNicolasAcevedo/ace-gym",
                tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Swiper"],
            },
            {
                id: 2,
                category: "fullstack",
                title: "Delivery Fisherton — Plataforma Full-Stack de E-Commerce y Delivery",
                description:
                    "Aplicación web integral de comercio electrónico y envíos desarrollada con React, TypeScript, Node.js, Express y PostgreSQL. Incluye integración con Mercado Pago, seguimiento de pedidos en mapa en vivo, correos automatizados con Inngest y Brevo, y paneles dedicados para administradores y repartidores.",
                image: "/assets/work/grocery-delivery-thumb.jpg",
                link: "https://market-delivery-mercadopago-7h2y.vercel.app/",
                github: "https://github.com/GabrielNicolasAcevedo/market-delivery-mercadopago",
                tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Mercado Pago"],
            },
            {
                id: 3,
                category: "frontend",
                title: "Gabriel Acevedo — Portfolio Web Bilingüe",
                description:
                    "Portfolio personal moderno y responsivo desarrollado con Next.js, TypeScript, Tailwind CSS y Shadcn UI. Incluye soporte completo en inglés y español con persistencia de idioma, transiciones animadas con Motion, carruseles interactivos con Swiper y formulario de contacto.",
                image: "/assets/work/portfolio-thumb.jpg",
                link: "https://personal-porfolio-ruddy-ten.vercel.app/",
                github: "https://github.com/GabrielNicolasAcevedo/personal-porfolio",
                tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Shadcn UI"],
            },

        ],

        contact: {
            heading: {
                first: "Ponete en",
                highlight: "Contacto",
            },
            description: [
                "Creo que la buena tecnología comienza por comprender a las personas y sus negocios.",
                "Ayudo a emprendedores a transformar sus ideas en soluciones digitales modernas que generan un impacto positivo.",
                "¿Tenés un proyecto en mente? Hagámoslo realidad.",
            ],
            location: "Rosario, Argentina",
            form: {
                firstname: "Nombre",
                lastname: "Apellido",
                email: "Correo electrónico",
                emailPlaceholder: "nombre@gmail.com",
                service: "Estoy interesado en",
                choose: "Seleccioná una opción",
                message: "Mensaje",
                messagePlaceholder: "Escribí tu mensaje...",
                send: "Enviar mensaje",
                sending: "Enviando...",
                success: "¡Tu mensaje fue enviado correctamente!",
                error: "No se pudo enviar el mensaje. Intentá nuevamente.",
            },
            services: {
                uiux: "Landing Page",
                webdev: "Desarrollo web",
                ecommerce: "Comercio electrónico",
            },
            copy: {
                phone: "Copiar teléfono",
                email: "Copiar correo",
                copied: "¡Copiado correctamente!",
            },
        },
        navigation: {
            downloadCV: "Descargar CV",
        },
    };

    export default es;