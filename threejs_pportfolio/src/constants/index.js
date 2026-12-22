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
        name: 'Experience',
        href: '#experience',
    },
    {
        id: 4,
        name: 'Projects',
        href: '#projects',
    },
    {
        id: 5,
        name: 'Contact',
        href: '#contact',
    },
];

export const myProjects = [
    {
        title: 'Fulcrum',
        desc: 'A distributed order-allocation service that routes orders across fulfillment centers while coordinating inventory and delivery costs.',
        subdesc:
            'Built with Java, Spring Boot, PostgreSQL, AWS, and OR-Tools. The system combines a linear-programming solver, demand forecasting, distributed workers, and CI checks; its simulated shipping cost was 18% lower than a greedy baseline.',
        href: 'https://github.com/MohamadRef/Fulcrum',
        texture: '/textures/project/project1.mp4',
        logo: '/assets/github.svg',
        logoStyle: {
            backgroundColor: '#17202b',
            border: '0.2px solid #27384b',
            boxShadow: '0px 0px 60px 0px #527aa34D',
        },
        spotlight: '/assets/spotlight1.png',
        tags: [
            { id: 1, name: 'Java' },
            { id: 2, name: 'Spring Boot' },
            { id: 3, name: 'PostgreSQL' },
            { id: 4, name: 'AWS' },
            { id: 5, name: 'OR-Tools' },
        ],
    },
    {
        title: 'Aidvise',
        desc: 'An AI health-tracking app for logging symptoms, meals, and hydration, with personalized suggestions based on user-entered information.',
        subdesc:
            'Built with React, TypeScript, Supabase, and the OpenAI API. Supabase Edge Functions generate tailored suggestions under row-level security, and the app includes PDF health exports and animated UI transitions.',
        href: 'https://github.com/MohamadRef/Aidvise',
        texture: '/textures/project/project3.mp4',
        logo: '/assets/project-logo3.png',
        logoStyle: {
            backgroundColor: '#123126',
            border: '0.2px solid #1b4635',
            boxShadow: '0px 0px 60px 0px #2383604D',
        },
        spotlight: '/assets/spotlight3.png',
        tags: [
            { id: 1, name: 'React' },
            { id: 2, name: 'TypeScript' },
            { id: 3, name: 'Supabase' },
            { id: 4, name: 'OpenAI API' },
        ],
    },
    {
        title: 'ResuMate',
        desc: 'A job-matching web app that analyzes resumes and extracts skill graphs to make role fit easier to understand.',
        subdesc:
            'Built with React and transformer models, ResuMate evaluates more than 200,000 roles through external job APIs and presents transparent skill-match scores.',
        href: 'https://github.com/MohamadRef/ResuMate',
        texture: '/textures/project/project2.mp4',
        logo: '/assets/project-logo2.png',
        logoStyle: {
            backgroundColor: '#13202F',
            border: '0.2px solid #17293E',
            boxShadow: '0px 0px 60px 0px #2F6DB54D',
        },
        spotlight: '/assets/spotlight2.png',
        tags: [
            { id: 1, name: 'React' },
            { id: 2, name: 'Transformer models' },
            { id: 3, name: 'REST APIs' },
        ],
    },
    {
        title: 'Robot Simulation Project',
        desc: 'An interactive robot grid simulation that demonstrates robot movement, direction changes, and grid-based logic.',
        subdesc:
            'Developed with C and Python, this project explores dynamic memory allocation, modular design, movement handling, and clear documentation.',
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
            { id: 1, name: 'C' },
            { id: 2, name: 'Python' },
        ],
    },
    {
        title: 'My Turtle Art',
        desc: 'An interactive Python Turtle project that turns code into geometric designs and creative patterns.',
        subdesc:
            'Built with Python’s Turtle module, this project combines visual creativity with programming logic to generate patterns from simple instructions.',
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
            { id: 1, name: 'Python' },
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
        name: 'Rivian and Volkswagen Group Technologies (RV Tech)',
        pos: 'Software Engineer Intern',
        duration: 'Sep 2026 - Present · Expected Apr 2027',
        title: 'Automated Bluetooth Low Energy (BLE) digital-key pairing across three vehicle architectures and scaled iOS and Android validation to 500 unattended CI runs. Built a Python TCP relay to restore hardware-in-the-loop bench connectivity on macOS runners and analyzed CI failures to separate infrastructure issues from product defects.',
        icon: '/assets/rv-tech-logo.jpg',
        details: [
            'Automated daily BLE digital-key pairing on hardware-in-the-loop benches across three vehicle architectures.',
            'Scaled iOS and Android key-pairing validation from zero to 500 unattended CI runs.',
            'Built a Python TCP relay to restore HIL bench connectivity on macOS CI runners when OS network extensions blocked it.',
            'Created a log-parsing classifier for 500 CI runs and found that 73% of failures came from infrastructure rather than product defects.',
        ],
    },
    {
        id: 2,
        name: 'Google Developer Student Clubs - SFU',
        pos: 'Software Developer',
        duration: 'Jan 2025 - Dec 2025',
        title: 'Organized hands-on workshops, peer-led coding labs, and technical seminars with multidisciplinary teams. Directed collaborative events and community projects built with Google developer tools.',
        icon: '/assets/gdsc.jpeg',
        details: [
            'Organized hands-on workshops, peer-led coding labs, and technical seminars to help members build practical skills.',
            'Worked with multidisciplinary teams to plan and run collaborative events.',
            'Directed community projects using Google developer tools to address real-world problems.',
        ],
    },
    {
        id: 3,
        name: 'Al-Taknia Telecommunications',
        pos: 'Software Developer Intern',
        duration: 'May 2024 - Aug 2024',
        title: 'Refactored a 20,000+ line Python, Java, and C++ codebase, reducing duplication by 35%. Increased test coverage by 40%, reduced production bugs by 20%, and improved team productivity by 25% with Python automation.',
        icon: '/assets/Altaknia.svg',
        details: [
            'Refactored a 20,000+ line Python, Java, and C++ codebase, reducing duplicated code by 35% and improving modularity.',
            'Added unit, integration, and manual tests, increasing test coverage by 40% and reducing production bugs by 20%.',
            'Implemented REST API CRUD operations, improving efficiency by 30% and reducing data retrieval delays by 15%.',
            'Automated routine development tasks with Python scripts, increasing team productivity by 25%.',
        ],
    },
    {
        id: 4,
        name: 'SFU Surge Hackathon',
        pos: 'Volunteer',
        duration: 'Oct 2024 - Dec 2024',
        title: 'Helped organize and support hackathon activities, answered participant questions, troubleshot issues, and supported teams through a collaborative event experience.',
        icon: '/assets/sfu_surge.jpeg',
        details: [
            'Helped coordinate and support hackathon activities throughout the event.',
            'Answered participant questions and troubleshot issues as they came up.',
            'Supported teams so they could stay engaged and work through the event smoothly.',
        ],
    },
    {
        id: 5,
        name: 'Fall Hack - SFU',
        pos: 'Mentor and Volunteer',
        duration: 'Oct 2024',
        title: 'Mentored hackathon teams as they brainstormed, troubleshot technical problems, and refined projects. Also supported event coordination to keep participants engaged.',
        icon: '/assets/sfu.png',
        details: [
            'Mentored hackathon teams as they brainstormed ideas and refined their projects.',
            'Helped teams troubleshoot technical problems during development.',
            'Supported event coordination and participant engagement.',
        ],
    },
    {
        id: 6,
        name: 'Computer Science Student Society',
        pos: 'Student Leader',
        duration: 'Sep 2024',
        title: 'Welcomed new Computing Science students, led Frosh activities, and helped students connect with the SFU computing science community.',
        icon: '/assets/sfu.png',
        details: [
            'Welcomed incoming Computing Science students to the SFU community.',
            'Led Frosh activities and helped new students connect with peers.',
            'Supported community-building within SFU Computing Science.',
        ],
    },
];
