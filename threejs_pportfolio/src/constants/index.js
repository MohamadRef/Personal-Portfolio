export const navLinks = [
    {
        id: 1,
        name: 'Home',
        href: '#home',
    },
    {
        id: 2,
        name: 'About',
        href: '#about',
    },
    {
        id: 3,
        name: 'Work',
        href: '#work',
    },
    {
        id: 4,
        name: 'Contact',
        href: '#contact',
    },
];

export const clientReviews = [
    {
        id: 1,
        name: 'Emily Johnson',
        position: 'Marketing Director at GreenLeaf',
        img: 'assets/review1.png',
        review:
            'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
    },
    {
        id: 2,
        name: 'Mark Rogers',
        position: 'Founder of TechGear Shop',
        img: 'assets/review2.png',
        review:
            'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
    },
    {
        id: 3,
        name: 'John Dohsas',
        position: 'Project Manager at UrbanTech ',
        img: 'assets/review3.png',
        review:
            'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
    },
    {
        id: 4,
        name: 'Ether Smith',
        position: 'CEO of BrightStar Enterprises',
        img: 'assets/review4.png',
        review:
            'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
    },
];

export const myProjects = [
    {
        title: 'Robot Simulation Project',
        desc: 'An interactive robot grid simulation built to demonstrate robot movement, direction changes, and grid-based logic using programming fundamentals.',
        subdesc:
            'Developed with C and Python, this project focuses on dynamic memory allocation, modular design, movement handling, and clean documentation to make the simulation easier to maintain and expand.',
        href: 'https://www.youtube.com/watch?v=zfAb95tJvZQ',
        texture: '/textures/project/project1.mp4',
        logo: '/assets/Robot.png',
        logoStyle: {
            backgroundColor: '#2A1816',
            border: '0.2px solid #36201D',
            boxShadow: '0px 0px 60px 0px #AA3C304D',
        },
        spotlight: '/assets/spotlight1.png',
        tags: [
            {
                id: 1,
                name: 'C',
                path: '/assets/C_Logo.svg',
            },
            {
                id: 2,
                name: 'Python',
                path: '/assets/Python.png',
            },
        ],
    },
    {
        title: 'ResuMate',
        desc: 'A job-matching web application that analyzes resumes and compares them with job postings to help users understand their skill fit and improve their applications.',
        subdesc:
            'Built with React and JavaScript, ResuMate uses resume analysis, skill graphs, and job compatibility scoring to give users clearer insight into how well their resume matches different roles.',
        href: 'https://www.youtube.com/watch?v=y5vE8y_f_OM',
        texture: '/textures/project/project2.mp4',
        logo: '/assets/project-logo2.png',
        logoStyle: {
            backgroundColor: '#13202F',
            border: '0.2px solid #17293E',
            boxShadow: '0px 0px 60px 0px #2F6DB54D',
        },
        spotlight: '/assets/spotlight2.png',
        tags: [
            {
                id: 1,
                name: 'React.js',
                path: '/assets/react.svg',
            },
            {
                id: 2,
                name: 'JavaScript',
                path: '/assets/javascript.png',
            },
        ],
    },
    {
        title: 'Aidvise',
        desc: 'An AI-driven health tracker that allows users to log symptoms, mood, sleep, hydration, and meals while receiving personalized suggestions.',
        subdesc:
            'Developed with React, TypeScript, Supabase, and Tailwind CSS, Aidvise uses secure authentication, AI-generated suggestions, and report exports to support personal health tracking.',
        href: 'https://www.youtube.com/watch?v=lEflo_sc82g',
        texture: '/textures/project/project3.mp4',
        logo: '/assets/project-logo3.png',
        logoStyle: {
            backgroundColor: '#60f5a1',
            background:
                'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
            border: '0.2px solid rgba(208, 213, 221, 1)',
            boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
        },
        spotlight: '/assets/spotlight3.png',
        tags: [
            {
                id: 1,
                name: 'React.js',
                path: '/assets/react.svg',
            },
            {
                id: 2,
                name: 'TypeScript',
                path: '/assets/typescript.png',
            },
            {
                id: 3,
                name: 'Tailwind CSS',
                path: '/assets/tailwindcss.png',
            },
        ],
    },
    {
        title: 'My Turtle Art',
        desc: 'An interactive Turtle Art project that visually brings coding to life through geometric designs and creative patterns.',
        subdesc:
            'Built with Python’s Turtle module, this project blends creativity with logic by using simple programming instructions to generate visual patterns and demonstrate core programming concepts.',
        href: 'https://www.youtube.com/watch?v=PuOVqP_cjkE',
        texture: '/textures/project/project4.mp4',
        logo: '/assets/Turtle.png',
        logoStyle: {
            backgroundColor: '#0E1F38',
            border: '0.2px solid #0E2D58',
            boxShadow: '0px 0px 60px 0px #2F67B64D',
        },
        spotlight: '/assets/spotlight4.png',
        tags: [
            {
                id: 1,
                name: 'Python',
                path: '/assets/Python.png',
            },
        ],
    },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
    return {
        deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
        deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
        cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
        reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
        ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
        targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
    };
};

export const workExperiences = [
    {
        id: 1,
        name: 'Google Developer Student Clubs - SFU',
        pos: 'Software Developer',
        duration: 'Jan 2025 - jan 2026',
        title: "Collaborating with peers to support hands-on workshops, coding sessions, and technical events at SFU. I contribute to community-focused projects, share technical knowledge, and help create a collaborative environment for students interested in software development and Google technologies.",
        icon: '/assets/gdsc.jpeg',
    },
    {
        id: 2,
        name: 'Al-Taknia Telecommunications',
        pos: 'Software Developer Intern',
        duration: 'May 2025 - August 2025',
        title: "Refactored a 20,000+ line codebase using Python, Java, and C++ to improve modularity and reduce code duplication. I also worked on testing, RESTful API CRUD operations, and Python automation scripts that helped improve efficiency, reduce bugs, and cut down repetitive manual work.",
        icon: '/assets/Altaknia.svg',
    },
    {
        id: 3,
        name: 'SFU Surge Hackathon',
        pos: 'Volunteer',
        duration: 'Oct 2024 - dec 2024',
        title: "Assisted with organizing and supporting hackathon activities to create a smooth experience for participants. I helped answer questions, troubleshoot issues, support teams, and promote a positive environment focused on collaboration, problem-solving, and creativity.",
        icon: '/assets/sfu_surge.jpeg',
    },
    {
        id: 4,
        name: 'Fall Hack - SFU',
        pos: 'Mentor and Volunteer',
        duration: 'Oct 2024',
        title: "Mentored hackathon participants by helping teams brainstorm ideas, troubleshoot technical problems, and refine their projects. I also supported event coordination to help participants stay productive and engaged throughout the hackathon.",
        icon: '/assets/sfu.png',
    },
    {
        id: 5,
        name: 'Computer Science Student Society',
        pos: 'Leader',
        duration: 'Sep 2024',
        title: "Volunteered as a leader for new computer science students, helping Froshies take part in activities, meet other students, and feel more connected to the SFU computing science community.",
        icon: '/assets/github.svg',
    },
];
