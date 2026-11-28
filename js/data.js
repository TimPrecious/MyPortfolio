// This file is the content desk: edit these objects once and the page updates everywhere.
const portfolioData = {
    name: 'Precious Tim', role: 'Front End Web Developer',
    tagline: 'Designing clear, thoughtful interfaces with just enough personality to stand out.',
    bio: [
        'I’m Precious, a front-end web developer who enjoys turning ideas into clear, responsive interfaces. I work with HTML, CSS, and JavaScript, paying attention to structure, visual hierarchy, and the small interactions that make a page feel considered.',
        'My projects range from recreating familiar sites to shaping clean marketing pages. I like breaking a design into tidy pieces, checking how it behaves across screen sizes, and refining the details until the experience feels easy to use. I’m always curious about why something works and how to make it work better.'
    ],
    projects: [
        {
            title: 'BlueEdge Task Manager',
            description: 'A lightweight task manager built with HTML, CSS, and JavaScript. Add, organize, and complete tasks in a clean, responsive interface that is simple to use on any device.',
            tags: ['HTML', 'CSS', 'JavaScript'],
            image: 'BlueEdge.png',
            live: 'https://bluedge-theta.vercel.app/',
            code: '#'
        },
        {
            title: 'Neat Laundry Services',
            description: 'A responsive website for Neat Services, an on-demand laundry and garment-care business in Port Harcourt. It presents the services clearly and makes it easy for customers to book a pickup.',
            tags: ['HTML', 'CSS', 'JavaScript'],
            image: 'neat-hero.png',
            live: 'https://neatservices-chi.vercel.app/',
            code: '#'
        },
        {
            title: 'Aura Studio',
            description: 'A minimalist creative-agency website showcasing branding, UI/UX, and responsive web design.',
            tags: ['HTML', 'CSS', 'JavaScript'],
            image: 'aura_studio.png',
            live: 'https://aura-studio-black-seven.vercel.app/',
            code: '#'
        },
        {
            title: 'Neat Books',
            description: 'A gamified bookkeeping app I designed and built for a laundry and garment-care business. It tracks sales, expenses and unpaid customers with an animated, playful interface, and it protects the data with encrypted storage and separate owner and branch logins.',
            tags: ['HTML', 'CSS', 'JavaScript'],
            image: '',
            live: 'https://neat-books.vercel.app/',
            code: 'https://github.com/TimPrecious/Neat-Books'
        },
        {
            title: 'Genera8',
            description: 'An all-in-one AI-powered productivity platform that brings multiple artificial intelligence tools into one workspace. Users can interact with an AI chatbot, generate images, convert speech to text, and manage their creative projects and conversation history through a simple, intuitive dashboard.',
            tags: ['Next.js', 'React', 'Groq API'],
            image: 'genera8.png',
            live: 'https://genera8-ai.vercel.app/',
            code: '#'
        }
    ],
    skillGroups: [
        { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Next.js'] },
        { title: 'Tools', items: ['Git', 'VS Code', 'AI Assisted'] }
    ],
    substackUrl: 'https://precioustim555.substack.com',
    blogPosts: [
        {
            date: '22 November 2026',
            title: 'You Say AI Makes Us Lazy. What Do You Think Technology Has Been Doing?',
            excerpt: 'A reflection on selective outrage, human-technology integration, and whether using powerful tools should make us intellectually passive.',
            tags: ['AI', 'technology', 'writing'],
            url: 'https://precioustim555.substack.com/p/you-say-ai-makes-us-lazy-what-do'
        }
    ],
    socialLinks: { email: 'hello@example.com', github: '#', linkedin: '#' }
};