import { PortfolioData } from '@/types';

export const portfolioData: PortfolioData = {
    personal: {
        name: 'Nithish Bharathwaj N',
        title: 'Cybersecurity & Full-Stack Developer • Intern @ ThinkInfo Cybertech',
        subtitle: 'Full-Stack Intern @ ThinkInfo Cybertech • CSE (Cybersecurity) @ CIT • 700+ DSA • Top 8 Aerothon 2026',
        bio: "I'm a Computer Science (Cyber Security) student at Chennai Institute of Technology and a stipended Full-Stack Developer Intern at ThinkInfo Cybertech Private Limited, where I build WebFoxShield—a real-time browser security platform. Outside work, I ship end-to-end solo products (WearAgain, ROAMIQ AI, DayMind AI), build under pressure with Team Null Pointers (SubAERO — Aerothon 2026 Top 8; Securox — Smart Horizon 2026 CV perception layer), hold Cisco CyberOps Associate & AWS Cloud Practitioner Essentials, compete in CTFs (UNI6CTF 2.0 #14/79), and have solved 700+ DSA problems (Peak Rating: 1888).",
        avatar: '/images/nithish-photo.jpg',
        location: 'Chennai, Tamil Nadu, India',
        email: 'nithishbharathwajn@gmail.com',
        phone: '+91 9363958388',
        resumeUrl: '/NITHISH_BHARATHWAJ_N_Resume_2026.pdf',
        website: 'https://github.com/Nithish-Bharathwaj-N',
        languages: [
            { name: 'English', level: 'Fluent' },
            { name: 'Tamil', level: 'Native' }
        ],
        socialLinks: [
            {
                platform: 'GitHub',
                url: 'https://github.com/Nithish-Bharathwaj-N',
                icon: 'github',
                username: '@Nithish-Bharathwaj-N'
            },
            {
                platform: 'LinkedIn',
                url: 'https://www.linkedin.com/in/nithish-bharathwaj-n-847a00379',
                icon: 'linkedin',
                username: 'Nithish Bharathwaj N'
            },
            {
                platform: 'LeetCode',
                url: 'https://leetcode.com/u/nithish_cit/',
                icon: 'code',
                username: '@nithish_cit'
            },
            {
                platform: 'Email',
                url: 'mailto:nithishbharathwajn@gmail.com',
                icon: 'mail',
                username: 'nithishbharathwajn@gmail.com'
            }
        ]
    },
    projects: [
        {
            id: 'proj-subaero',
            slug: 'subaero',
            title: 'SubAERO',
            description: 'Aerospace Digital Twin & PHM Platform for HAL Tejas turbojet engines. Top 8 Finalist in Aerothon 2026 (HAL & IIT Indore).',
            longDescription: 'Built with Team Null Pointers for HAL × IIT Indore Aerothon 2026 (Top 8 Finalist nationwide). As Full-Stack Developer, I designed the React 19/TypeScript UI, connected FastAPI backend endpoints for aero-thermal physics and ML inference, and integrated the interactive Three.js WebGL 3D turbojet twin with Remaining Useful Life (RUL) advisories.',
            image: '/images/subaero-preview.jpg',
            techStack: ['React 19', 'TypeScript', 'Three.js', 'Python', 'FastAPI', 'Scikit-Learn', 'Tailwind CSS'],
            tools: ['VS Code', 'Git', 'Vercel'],
            status: 'completed',
            repoUrl: 'https://github.com/Nithish-Bharathwaj-N/SubAERO',
            demoUrl: 'https://null-pointers-aerothon-2026.vercel.app/',
            startDate: '2026-05-01',
            endDate: '2026-08-31',
            role: 'Full-Stack Developer',
            customTimeline: 'May – Aug 2026',
            team: 'Team Null Pointers (Aerothon 2026)',
            category: '3D WebGL & AI Digital Twin',
            highlights: [
                'Top 8 Aerothon 2026 Finalist (HAL & IIT Indore)',
                'Full-Stack React 19 + FastAPI + Three.js WebGL Integration',
                'Multi-target ML Regression with 98.7%–99.9% R² Accuracy'
            ],
            features: [
                {
                    title: 'Core System Capabilities',
                    items: [
                        '**Interactive 3D Engine Inspection**: Explode and inspect HAL Tejas turbojet engine subcomponents in real-time.',
                        '**Aero-Thermal Physics Modeling**: Simulate turbine inlet temperatures, pressure ratios, and fuel flow rates.',
                        '**Predictive Maintenance (PHM)**: Machine learning algorithms estimate Remaining Useful Life (RUL) and anomaly flags.'
                    ]
                }
            ],
            installation: [
                {
                    title: 'Repository Setup',
                    code: 'git clone https://github.com/Nithish-Bharathwaj-N/SubAERO.git\ncd SubAERO\nnpm install\nnpm run dev',
                    type: 'code'
                }
            ]
        },
        {
            id: 'proj-securox',
            slug: 'securox',
            title: 'Securox',
            description: 'AI-driven cyber risk intelligence & cyber-physical surveillance platform built with Team Null Pointers for Smart Horizon 2026.',
            longDescription: 'Owned the Computer Vision & Traffic Perception layer (Physical Perception Layer) for Securox. Built an OpenCV + YOLO pipeline so the cyber-risk platform independently verifies real-world road conditions, traffic density, queue-length anomalies, and emergency vehicles instead of blindly trusting a compromised digital traffic controller.',
            image: '/images/timeline-securox.png',
            techStack: ['Python', 'OpenCV', 'YOLO', 'FastAPI', 'XGBoost', 'Scikit-Learn', 'Pytest'],
            tools: ['Linux', 'Git', 'Pytest'],
            status: 'completed',
            repoUrl: 'https://github.com/Nithish-Bharathwaj-N',
            startDate: '2026-09-01',
            endDate: '2026-09-05',
            role: 'Computer Vision & Traffic Perception Lead',
            customTimeline: 'Sep 2026',
            team: 'Team Null Pointers (Smart Horizon 2026)',
            category: 'Cybersecurity & Computer Vision',
            highlights: [
                'OpenCV + YOLO Physical Perception Pipeline',
                'Traffic Density, Queue Anomaly & Ambulance Detection',
                'Structured Traffic Event API for Cyber-Risk Engine'
            ]
        },
        {
            id: 'proj-wearagain',
            slug: 'wearagain',
            title: 'WearAgain',
            description: 'Solo AI-powered personal wardrobe intelligence platform — shipped React Native (Expo) Android APK, Supabase PostgreSQL backend & web companion.',
            longDescription: 'Complete fashion-tech platform helping users digitize physical clothes with AI attribute recognition, get deterministic 6-factor outfit recommendations synced with Open-Meteo 7-day forecasts, track cost-per-wear analytics, and curb impulse purchases. Backed by a 20-table Supabase PostgreSQL schema with strict Row-Level Security (RLS) and Vitest test suite.',
            image: '/images/wearagain/01_home.png',
            techStack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Zustand', 'Vitest'],
            tools: ['Expo EAS', 'VS Code', 'Git'],
            status: 'completed',
            repoUrl: 'https://github.com/Nithish-Bharathwaj-N/WEARAGAIN',
            demoUrl: 'https://github.com/Nithish-Bharathwaj-N/WEARAGAIN/releases/tag/v1.0.0',
            startDate: '2026-10-01',
            endDate: '2026-12-01',
            role: 'Solo Full-Stack & Mobile Developer',
            customTimeline: 'Oct – Dec 2026',
            team: 'Personal Project',
            category: 'Mobile & Full-Stack AI',
            highlights: [
                'Shipped Standalone Android APK (v1.0.0)',
                '20-Table Supabase PostgreSQL Schema with Strict RLS',
                'Deterministic 6-Factor Outfit Engine + Open-Meteo Planner'
            ]
        },
        {
            id: 'proj-roamiq-ai',
            slug: 'roamiq-ai',
            title: 'ROAMIQ AI',
            description: 'Solo full-stack travel intelligence monorepo delivering AI Copilot itineraries, 3D Earth discovery, and collaborative trip collections.',
            longDescription: 'ROAMIQ AI (VoyageAI V2) is a pnpm/Turborepo full-stack platform built with Next.js 16 (App Router, Turbopack), React 19, TanStack Query, NestJS, Prisma ORM, PostgreSQL, and Supabase Auth—deployed live on Vercel and Railway.',
            image: '/images/voyage-preview.jpg',
            techStack: ['Next.js 16', 'NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
            tools: ['VS Code', 'Git', 'Vercel', 'Railway'],
            status: 'completed',
            repoUrl: 'https://github.com/Nithish-Bharathwaj-N/roamiq',
            demoUrl: 'https://roamiq-ai.vercel.app',
            startDate: '2026-08-01',
            endDate: '2026-11-30',
            role: 'Solo Full-Stack Developer',
            customTimeline: 'Aug – Nov 2026',
            team: 'Personal Project',
            category: 'AI Application',
            highlights: ['Live Production on Vercel & Railway', 'AI Copilot Multi-Day Planner', 'Interactive 3D Earth Explore & Group Collections']
        },
        {
            id: 'proj-queue-cure',
            slug: 'queue-cure',
            title: 'QueueCure AI',
            description: 'Real-time healthcare queue & clinic OS with Socket.IO live token tracking, RBAC, HMAC-SHA256 signed QR check-ins, and AI triage.',
            longDescription: 'Digitizes hospital queues across Patient, Receptionist, Doctor, and Admin workflows backed by JWT + Role-Based Access Control (RBAC), HMAC-SHA256 expiring QR codes, real-time Socket.IO queue synchronization, and AI symptom severity routing.',
            image: '/images/queuecure-preview.jpg',
            techStack: ['Next.js 15', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL 15', 'Socket.IO'],
            tools: ['VS Code', 'Docker', 'Postman', 'Git'],
            status: 'completed',
            repoUrl: 'https://github.com/Nithish-Bharathwaj-N/QUEUE-CURE---AI',
            startDate: '2025-12-01',
            endDate: '2026-07-06',
            role: 'Full-Stack Developer',
            customTimeline: 'Dec 2025 – Jul 2026',
            team: 'Personal / Challenge Build',
            category: 'Healthcare SaaS',
            highlights: ['Real-time Socket.IO Queue Sync', 'JWT RBAC & HMAC-SHA256 Expiring QR', 'PostgreSQL 15 + Prisma ORM']
        }
    ],
    experiences: [
        {
            id: 'exp-thinkinfo',
            company: 'ThinkInfo Cybertech Private Limited',
            position: 'Full-Stack Developer Intern',
            description: 'Building and shipping WebFoxShield—a real-time browser security platform covering phishing detection, data loss prevention (DLP), and malware upload protection.',
            responsibilities: [
                'Developing the Manifest V3 Chrome extension using React, TypeScript, Vite, and Zustand (background service workers, DLP/upload interceptors, auth bridges).',
                'Building and integrating the web-based admin dashboard and backend APIs for policy management and security telemetry.',
                'Implementing client-side interception workflows, type-safe state management, and POC testing.'
            ],
            skills: ['React', 'TypeScript', 'Chrome Extensions (MV3)', 'Zustand', 'Vite', 'Cybersecurity'],
            startDate: '2026-10-01',
            customTimeline: 'Oct 2026 – Present',
            isOngoing: true,
            location: 'Chennai, India',
            type: 'internship',
            logo: '/images/thinkinfo-logo.png',
            galleryImages: ['/images/webfoxshield-logo.png', '/images/thinkinfo-logo.png']
        },
        {
            id: 'exp-wearagain',
            company: 'WearAgain (Personal Project)',
            position: 'Solo Full-Stack & Mobile Developer',
            description: 'Built and shipped a standalone React Native (Expo) Android APK (v1.0.0) and web companion for AI-powered personal wardrobe intelligence.',
            responsibilities: [
                'Built the React Native / Expo Router mobile app with Zustand, AI clothing attribute tagging, a 6-factor outfit engine, and Open-Meteo 7-day planning.',
                'Architected a 20-table Supabase PostgreSQL schema with strict Row-Level Security (RLS) and triggers.',
                'Shipped the standalone Android APK (v1.0.0) backed by 15 passing Vitest unit test suites.'
            ],
            skills: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vitest'],
            startDate: '2026-10-01',
            endDate: '2026-12-01',
            customTimeline: 'Oct – Dec 2026',
            isOngoing: false,
            location: 'Chennai, India',
            type: 'full-time',
            logo: '/images/wearagain/01_home.png',
            galleryImages: [
                '/images/wearagain/01_home.png',
                '/images/wearagain/02_wardrobe.png',
                '/images/wearagain/03_mix_match.png',
                '/images/wearagain/04_planner.png',
                '/images/wearagain/07_insights.png'
            ]
        },
        {
            id: 'exp-securox',
            company: 'Securox — Smart Horizon 2026 (Team Null Pointers)',
            position: 'Computer Vision & Traffic Perception Lead',
            description: 'Built the physical perception layer (OpenCV + YOLO) for Securox at the Smart Horizon 2026 48-Hour International Hackathon so the AI cyber-risk engine independently verifies road and emergency-vehicle state.',
            responsibilities: [
                'Built the OpenCV camera ingestion and frame preprocessing pipeline.',
                'Implemented YOLO object detection, traffic density scoring, queue-length estimation, and ambulance detection.',
                'Exposed the structured Traffic Event API backed by computer-vision tests.'
            ],
            skills: ['Python', 'OpenCV', 'YOLO', 'FastAPI', 'XGBoost', 'Pytest'],
            startDate: '2026-09-03',
            endDate: '2026-09-05',
            customTimeline: 'Sep 2026',
            isOngoing: false,
            location: 'Bengaluru, India',
            type: 'contract',
            logo: '/certificate/smart-horizon-2026.jpg',
            galleryImages: ['/certificate/smart-horizon-2026.jpg', '/images/timeline-securox.png']
        },
        {
            id: 'exp-subaero',
            company: 'SubAERO — Aerothon 2026 (HAL & IIT Indore)',
            position: 'Full-Stack Developer (Team Null Pointers)',
            description: 'Engineered an aerospace-grade 3D Digital Twin for HAL Tejas turbojet engines using React 19, TypeScript, Three.js, FastAPI, and multi-target ML regression (98.7–99.9% R² accuracy). Top 8 National Finalist.',
            responsibilities: [
                'Designed and built the interactive frontend UI and real-time telemetry dashboards in React 19 & TypeScript.',
                'Built FastAPI backend services and connected the frontend to ML health prediction & physics-validation endpoints.',
                'Ranked Top 8 nationwide in the final offline round at IIT Indore.'
            ],
            skills: ['React 19', 'TypeScript', 'Three.js', 'FastAPI', 'Python', 'Scikit-Learn'],
            startDate: '2026-06-01',
            endDate: '2026-08-08',
            customTimeline: 'Jun – Aug 2026',
            isOngoing: false,
            location: 'IIT Indore / Chennai',
            type: 'contract',
            logo: '/images/subaero-preview.jpg',
            galleryImages: ['/certificate/aerothon-2026.jpg', '/images/subaero-preview.jpg', '/images/aircraft.jpg']
        },
        {
            id: 'exp-trae-hackathon',
            company: 'Notion Workshop & "Unbound Creativity with Trae" Hackathon',
            position: 'Participant & Builder (Team D3dS3c)',
            description: 'Actively participated in the Notion Workshop and "Unbound Creativity with Trae" 8-hour in-person hackathon organized by HackBriven at Ojone Office, Bangalore.',
            responsibilities: [
                'Participated in intensive 8-hour in-person hackathon at Ojone Office, Bangalore.',
                'Built AI workflow prototypes using Trae AI & Notion API integrations.',
                'Represented Team D3dS3c in competitive live hacking demo.'
            ],
            skills: ['Trae AI', 'Notion API', 'Hackathon', 'React', 'Rapid Prototyping'],
            startDate: '2026-05-30',
            endDate: '2026-05-30',
            customTimeline: 'May 30, 2026',
            isOngoing: false,
            location: 'Ojone Office, Bangalore',
            type: 'contract',
            logo: '/certificate/trae-notion-hackathon.jpg',
            galleryImages: [
                '/certificate/trae-notion-hackathon.jpg',
                '/gallery/hackathon-bangalore-1.jpg',
                '/gallery/hackathon-bangalore-2.jpg',
                '/certificate/hackbriven-trae-cert.jpg'
            ]
        },
        {
            id: 'exp-roamiq-ai',
            company: 'ROAMIQ AI (Personal Project)',
            position: 'Solo Full-Stack Developer',
            description: 'Built and deployed a pnpm/Turborepo travel intelligence platform with AI Copilot itineraries, interactive 3D Earth explore, and group trip collections.',
            responsibilities: [
                'Architected Next.js 16 (App Router, Turbopack) + React 19 frontend deployed on Vercel.',
                'Built NestJS + Prisma ORM + PostgreSQL backend deployed on Railway with Supabase Auth.',
                'Implemented AI itinerary generation, reservations, and collaborative group collections.'
            ],
            skills: ['Next.js 16', 'NestJS', 'Prisma', 'PostgreSQL', 'TypeScript', 'Supabase'],
            startDate: '2026-08-01',
            endDate: '2026-11-30',
            customTimeline: 'Aug – Nov 2026',
            isOngoing: false,
            location: 'Chennai, India',
            type: 'full-time',
            logo: '/images/voyage-preview.jpg',
            galleryImages: ['/images/voyage-preview.jpg']
        },
        {
            id: 'exp-queue-cure',
            company: 'QueueCure AI — Healthcare OS',
            position: 'Full-Stack Developer',
            description: 'Developed a real-time healthcare queue & clinic OS with Socket.IO live token tracking, RBAC, HMAC-SHA256 signed QR check-ins, and AI triage.',
            responsibilities: [
                'Engineered real-time bidirectional queue synchronization with Socket.IO across 4 role-isolated portals.',
                'Implemented JWT + RBAC authentication, HMAC-SHA256 expiring QR codes, and PostgreSQL 15 + Prisma ORM.',
                'Earned Wooble Verified Certificate ID 21A79FEAE54F015C75F3595F6B.'
            ],
            skills: ['Next.js 15', 'TypeScript', 'Socket.IO', 'Express', 'Prisma', 'PostgreSQL 15'],
            startDate: '2025-12-01',
            endDate: '2026-07-06',
            customTimeline: 'Dec 2025 – Jul 2026',
            isOngoing: false,
            location: 'Chennai, India',
            type: 'full-time',
            logo: '/certificate/wooble-queue-cure.jpg',
            galleryImages: ['/certificate/wooble-queue-cure.jpg', '/images/queuecure-preview.jpg']
        },
        {
            id: 'exp-aws-genai',
            company: 'AWS Academy × AICTE × EduSkills',
            position: 'Generative AI Virtual Intern',
            description: 'Completed an intensive 10-week virtual internship focusing on Generative AI architectures, Large Language Models, Prompt Engineering, and AWS Cloud AI infrastructure (Grade O).',
            responsibilities: [
                'Learned Generative AI architectures, transformer models, and AWS Cloud AI infrastructure.',
                'Worked with Foundation Models, LLMs, Prompt Engineering, and AWS AI services.',
                'Earned Grade "O" (Outstanding) certification from AICTE, EduSkills & AWS Academy.'
            ],
            skills: ['AWS Cloud', 'Generative AI', 'Foundation Models', 'Prompt Engineering', 'LLMs'],
            startDate: '2025-10-01',
            endDate: '2025-12-31',
            customTimeline: 'Oct – Dec 2025',
            isOngoing: false,
            location: 'Remote, India',
            type: 'internship',
            logo: '/certificate/aws-genai-virtual-internship.jpg',
            galleryImages: ['/certificate/aws-genai-virtual-internship.jpg']
        },
        {
            id: 'exp-cit-cyber',
            company: 'Chennai Institute of Technology (CIT)',
            position: 'B.E. Computer Science & Engineering (Cyber Security)',
            description: 'Enrolled in B.E. Computer Science and Engineering with specialization in Cyber Security. Maintaining an 8.48/10 CGPA while specializing in network security, ethical hacking, cryptography, and full-stack AI applications.',
            responsibilities: [
                'Enrolled in B.E. CSE (Cyber Security) under Anna University curriculum at CIT.',
                'Active student member in Cybersecurity Research Club & Competitive Programming Club.',
                'Maintained high academic standing (CGPA 8.48/10) alongside hackathons & research.'
            ],
            skills: ['Cybersecurity', 'Network Security', 'Cryptography', 'Algorithms', 'Computer Science'],
            startDate: '2025-09-01',
            endDate: '2029-05-31',
            customTimeline: 'Sep 2025 – May 2029',
            isOngoing: true,
            location: 'Chennai, Tamil Nadu, India',
            type: 'full-time',
            logo: '/images/timeline-cit-college.png',
            galleryImages: ['/images/timeline-cit-college.png']
        },
        {
            id: 'exp-leetcode-cp',
            company: 'LeetCode & Competitive Programming',
            position: '700+ DSA Problems Solved · Peak Rating 1888',
            description: 'Solved 700+ DSA problems across LeetCode and competitive platforms with a peak LeetCode contest rating of 1888 and a 118-day continuous coding streak.',
            responsibilities: [
                'Maintained a continuous 118-day coding streak.',
                'Achieved peak contest rating of 1888.',
                'Solved 700+ Data Structures, Algorithms, DP, and Graph challenges.'
            ],
            skills: ['Data Structures', 'Algorithms', 'C++', 'Python', 'Problem Solving'],
            startDate: '2025-06-01',
            endDate: '2026-12-01',
            customTimeline: 'Jun 2025 – Present',
            isOngoing: true,
            location: 'Online',
            type: 'contract',
            logo: '/images/timeline-leetcode-cp.png',
            galleryImages: ['/images/timeline-leetcode-cp.png']
        },
        {
            id: 'exp-cisco-cert',
            company: 'Cisco Networking Academy & OpenEDG',
            position: 'CyberOps Associate, Python & Networking Certifications',
            description: 'Completed Cisco CyberOps Associate alongside certified training in Operating Systems Basics, Networking Basics, Introduction to Cybersecurity, Modern AI, Data Science, and Python Essentials 1 & 2.',
            responsibilities: [
                'Mastered SOC operations, network intrusion analysis, and incident response in CyberOps Associate.',
                'Earned verified Cisco Networking Academy & OpenEDG Python Institute credentials.',
                'Applied OS, networking, and Python fundamentals to real-world security projects.'
            ],
            skills: ['CyberOps', 'Python 3', 'Network Security', 'Operating Systems', 'Cybersecurity'],
            startDate: '2025-03-01',
            endDate: '2026-12-01',
            customTimeline: 'Mar 2025 – Present',
            isOngoing: true,
            location: 'Chennai Institute of Technology',
            type: 'internship',
            logo: '/certificate/cisco-cybersecurity.png',
            galleryImages: [
                '/certificate/cisco-cybersecurity.png',
                '/certificate/cisco-python-essentials-1.jpg',
                '/certificate/cisco-modern-ai.png',
                '/certificate/cisco-os-basics.png'
            ]
        }
    ],
    education: [
        {
            id: 'edu-cit',
            institution: 'Chennai Institute of Technology',
            degree: 'Bachelor of Engineering (B.E.)',
            major: 'Computer Science and Engineering (Cyber Security)',
            startDate: '2025-09-01',
            isOngoing: true,
            activities: [
                'Cybersecurity Research Club Member',
                'Competitive Programming & Hackathons Club'
            ],
            achievements: [
                'Top 8 Finalist in Aerothon 2026 (HAL & IIT Indore)',
                '700+ DSA Problems Solved (Peak Rating: 1888)'
            ]
        }
    ],
    achievements: [
        {
            id: 'ach-aerothon',
            title: 'Top 8 Finalist – Aerothon 2026',
            issuer: 'HAL (Hindustan Aeronautics Limited) & IIT Indore',
            date: '2026-08-08',
            description: 'National Aerospace Hackathon finalist for building SubAERO (HAL Tejas Turbojet 3D Digital Twin & PHM system) with Team Null Pointers. Ranked Top 8 nationwide at IIT Indore.',
            image: '/certificate/aerothon-2026.jpg',
            category: 'award',
            type: 'National Award',
            credentialId: 'HAL-IIT-AERO-2026-TOP8',
            credentialUrl: 'https://null-pointers-aerothon-2026.vercel.app/',
            tags: ['Aerothon', 'HAL', 'IIT Indore', 'Top 8 Finalist']
        },
        {
            id: 'ach-cyberops',
            title: 'Cisco CyberOps Associate',
            issuer: 'Cisco',
            date: '2026-11-30',
            description: 'Completed Cisco CyberOps Associate covering SOC monitoring, network intrusion analysis, host-based/endpoint threat analysis, incident response, and computer forensics.',
            image: '/certificate/cisco-cyberops-associate.jpg',
            category: 'certification',
            type: 'Cybersecurity Certification',
            credentialId: '65970ebd-bac1-4aad-8b5f-407a546644ad',
            tags: ['CyberOps', 'SecOps', 'Incident Response', 'Threat Detection']
        },
        {
            id: 'ach-aws-cp',
            title: 'AWS Cloud Practitioner Essentials',
            issuer: 'Amazon Web Services (AWS)',
            date: '2026-10-25',
            description: 'Completed AWS Training & Certification Cloud Practitioner Essentials covering core AWS services, cloud architecture, and shared responsibility security.',
            image: '/certificate/aws-cloud-practitioner.jpg',
            category: 'certification',
            type: 'Cloud Certification',
            credentialId: 'AWS-CPE-2026',
            tags: ['AWS', 'Cloud Computing', 'Cloud Security']
        },
        {
            id: 'ach-nptel-iot',
            title: 'Introduction to Internet of Things (ELITE — 69%)',
            issuer: 'NPTEL / IIT Kharagpur',
            date: '2026-10-31',
            description: 'Completed the 12-week NPTEL course with ELITE certification (69% consolidated score; 24.91/25 assignments) among 82,864 registered candidates.',
            image: '/certificate/nptel-iot.jpg',
            category: 'certification',
            type: 'NPTEL ELITE Certification',
            credentialId: 'NPTEL26CS161S485117041',
            tags: ['NPTEL', 'IIT Kharagpur', 'IoT', 'ELITE']
        },
        {
            id: 'ach-smarthorizon',
            title: 'Smart Horizon 2026 (48-Hour International Hackathon)',
            issuer: 'New Horizon College of Engineering, Bengaluru',
            date: '2026-09-05',
            description: 'Built the OpenCV + YOLO Computer Vision & Traffic Perception layer for Securox with Team Null Pointers during the 48-hour international hackathon.',
            image: '/certificate/smart-horizon-2026.jpg',
            category: 'recognition',
            type: 'International Hackathon',
            credentialId: 'SH-FIN-05-2026',
            tags: ['Smart Horizon 2026', 'Securox', 'OpenCV', 'YOLO']
        },
        {
            id: 'ach-uni6ctf',
            title: 'UNI6CTF 2.0 – Rank #14 of 79 (12,825 pts)',
            issuer: 'UNI6CTF (Diwali Edition)',
            date: '2026-11-04',
            description: 'Ranked #14 out of 79 teams/competitors with 12,825 points in the 24-hour UNI6CTF 2.0 online Capture The Flag competition.',
            image: '/certificate/uni6ctf-2.png',
            category: 'recognition',
            type: 'CTF Competition',
            credentialId: 'UNI6CTF-2026-0033',
            tags: ['CTF', 'UNI6CTF', 'Rank 14', 'Cybersecurity']
        },
        {
            id: 'ach-blackout-ctf',
            title: 'BLACKOUT CTF – Score 1980 / 2280',
            issuer: 'Nexploit Security Operations',
            date: '2026-11-01',
            description: 'Competed in BLACKOUT CTF under handle NIXARCH, scoring 1980 / 2280 across live cybersecurity challenges.',
            image: '/certificate/blackout-ctf.png',
            category: 'recognition',
            type: 'CTF Competition',
            credentialId: 'NX-BLACKOUT-0148',
            tags: ['CTF', 'BLACKOUT CTF', 'Nexploit', 'Cybersecurity']
        },
        {
            id: 'ach-forage-tata',
            title: 'Tata Cybersecurity Analyst Job Simulation (IAM)',
            issuer: 'Tata / Forage',
            date: '2026-10-28',
            description: 'Completed practical tasks in Identity & Access Management (IAM) fundamentals, IAM strategy assessment, custom IAM solutions, and platform integration.',
            image: '/certificate/tata-iam-forage.jpg',
            category: 'certification',
            type: 'Job Simulation',
            credentialId: '6ae1953c4029c0cf103c0ca3',
            tags: ['IAM', 'Tata', 'Forage', 'Cybersecurity']
        },
        {
            id: 'ach-forage-mastercard',
            title: 'Mastercard Cybersecurity Job Simulation',
            issuer: 'Mastercard / Forage',
            date: '2026-10-28',
            description: 'Completed practical cybersecurity tasks designing phishing email simulations and interpreting simulation results.',
            image: '/certificate/mastercard-cyber-forage.jpg',
            category: 'certification',
            type: 'Job Simulation',
            credentialId: '6ae1938f7b8491114253023a',
            tags: ['Mastercard', 'Forage', 'Phishing Analysis', 'Cybersecurity']
        },
        {
            id: 'ach-forage-deloitte',
            title: 'Deloitte Cyber Job Simulation',
            issuer: 'Deloitte / Forage',
            date: '2026-10-19',
            description: 'Completed practical cyber security tasks focused on enterprise risk and security analysis scenarios.',
            image: '/certificate/deloitte-cyber-forage.jpg',
            category: 'certification',
            type: 'Job Simulation',
            credentialId: '6ad64b4151a640ee737d7e24',
            tags: ['Deloitte', 'Forage', 'Cybersecurity']
        },
        {
            id: 'ach-leetcode',
            title: '706 DSA Solved · Rating 1870 (Peak 1888 · Knight)',
            issuer: 'LeetCode',
            date: '2026-12-01',
            description: 'Solved 706 DSA problems (302 Easy, 354 Medium, 50 Hard) with a 1,870 contest rating (Peak 1,888, Knight — Top 5.76% globally).',
            image: '/images/timeline-leetcode-cp.png',
            category: 'recognition',
            type: 'Competitive Programming',
            credentialId: 'LEETCODE-NITHISH_CIT',
            credentialUrl: 'https://leetcode.com/u/nithish_cit/',
            tags: ['LeetCode', 'Knight', 'DSA', '706 Solved']
        },
        {
            id: 'ach-aws-cert',
            title: 'AWS Academy Gen-AI Virtual Internship Certificate',
            issuer: 'AICTE × EduSkills × AWS Academy',
            date: '2025-12-15',
            description: '10-week Gen-AI Virtual Internship completed with Grade "O" (Outstanding), certified by AICTE, EduSkills, Ministry of Education & AWS Academy.',
            image: '/certificate/aws-genai-virtual-internship.jpg',
            category: 'certification',
            type: 'Cloud & AI Certification',
            credentialId: '099e0848411ed965caba84074e09f0d6',
            tags: ['AWS Academy', 'Gen-AI', 'AICTE', 'Grade O']
        },
        {
            id: 'ach-cisco',
            title: 'Cisco Operating Systems Basics, Python & Cybersecurity',
            issuer: 'Cisco Networking Academy',
            date: '2026-07-01',
            description: 'Completed Operating Systems Basics, Networking Basics, Introduction to Data Science, Introduction to Cybersecurity, Introduction to Modern AI, and Python Essentials 1 & 2.',
            image: '/certificate/cisco-os-basics.png',
            category: 'certification',
            type: 'Cybersecurity & CS Certification',
            credentialId: 'CISCO-NETACAD-2026',
            tags: ['Cisco', 'OS Basics', 'Networking', 'Python', 'Data Science']
        },
        {
            id: 'ach-cisco-ds',
            title: 'Cisco Introduction to Data Science',
            issuer: 'Cisco',
            date: '2026-12-02',
            description: 'Completed Cisco Introduction to Data Science covering data collection, exploratory analysis, data engineering foundations, and machine learning workflows.',
            image: '/certificate/cisco-data-science.jpg',
            category: 'certification',
            type: 'Data Science Certification',
            credentialId: 'ad97169c-aca3-4d38-86f4-cf59fb839ac2',
            tags: ['Cisco', 'Data Science', 'Analytics', 'Machine Learning']
        },
        {
            id: 'ach-cisco-net',
            title: 'Cisco Networking Basics',
            issuer: 'Cisco',
            date: '2026-12-02',
            description: 'Completed Cisco Networking Basics covering network protocols, IP addressing, routing, switching, wireless connectivity, and network troubleshooting.',
            image: '/certificate/cisco-networking-basics.jpg',
            category: 'certification',
            type: 'Networking Certification',
            credentialId: '86d86226-6a2d-4792-aaa8-6350b28ba61f',
            tags: ['Cisco', 'Networking', 'TCP/IP', 'Infrastructure']
        },
        {
            id: 'ach-wooble-queuecure',
            title: "Wooble Verified Certificate – Queue Cure '26",
            issuer: 'Wooble',
            date: '2026-07-06',
            description: "Awarded for participating in a skill-based challenge hosted on Wooble, evidenced by a verified proof-of-work submission for Queue Cure '26.",
            image: '/certificate/wooble-queue-cure.jpg',
            category: 'certification',
            type: 'Verified Skill Challenge',
            credentialId: '21A79FEAE54F015C75F3595F6B',
            tags: ['Wooble', 'Queue Cure 26', 'Verified Certificate']
        },
        {
            id: 'ach-trae-hackathon',
            title: 'Notion Workshop & "Unbound Creativity with Trae" Hackathon',
            issuer: 'HackBriven × Notion × Trae × Ojone',
            date: '2026-05-30',
            description: 'Actively participated in the Notion Workshop and "Unbound Creativity with Trae" 8-hour in-person hackathon organized by HackBriven at Ojone Office, Bangalore.',
            image: '/certificate/trae-notion-hackathon.jpg',
            category: 'certification',
            type: 'In-Person Hackathon',
            credentialId: 'UNBOU-4JQV2E',
            tags: ['Trae', 'Notion', 'HackBriven', 'Bangalore Hackathon']
        },
        {
            id: 'ach-rootaccess-ctf',
            title: 'RootAccess CTF 2026 Certificate of Participation',
            issuer: 'IIEST Shibpur (Revelation 5.0)',
            date: '2026-03-15',
            description: 'Competed as Team D3dS3c representing Chennai Institute of Technology in RootAccess CTF 2026 under Revelation 5.0 organized by IIEST Shibpur.',
            image: '/certificate/rootaccess-ctf-iiest.jpg',
            category: 'certification',
            type: 'Cybersecurity CTF',
            credentialId: 'IIEST-CTF-2026-D3dS3c',
            tags: ['CTF', 'RootAccess CTF', 'IIEST Shibpur', 'Team D3dS3c']
        }
    ],
    techStack: [
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', category: 'language', url: 'https://python.org' },
        { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg', category: 'language', url: 'https://isocpp.org' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', category: 'language', url: 'https://typescriptlang.org' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', category: 'language', url: 'https://javascript.info' },
        { name: 'SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', category: 'language', url: 'https://postgresql.org' },
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'framework', url: 'https://react.dev' },
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', category: 'framework', url: 'https://nextjs.org' },
        { name: 'NestJS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg', category: 'framework', url: 'https://nestjs.com' },
        { name: 'Three.js (WebGL)', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg', category: 'library', url: 'https://threejs.org' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', category: 'framework', url: 'https://nodejs.org' },
        { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', category: 'framework', url: 'https://expressjs.com' },
        { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', category: 'framework', url: 'https://fastapi.tiangolo.com' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', category: 'library', url: 'https://tailwindcss.com' },
        { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', category: 'database', url: 'https://postgresql.org' },
        { name: 'Prisma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg', category: 'database', url: 'https://prisma.io' },
        { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg', category: 'database', url: 'https://supabase.com' },
        { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', category: 'tool', url: 'https://docker.com' },
        { name: 'Git & GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', category: 'tool', url: 'https://github.com' },
        { name: 'Scikit-learn', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg', category: 'ai', url: 'https://scikit-learn.org' },
        { name: 'OpenCV', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg', category: 'ai', url: 'https://opencv.org' },
    ],
    hardSkills: [
        { name: 'Full-Stack Web & Mobile Development', category: 'software', level: 'intermediate', description: 'Building production web and mobile apps with Next.js 16, React 19, React Native (Expo), NestJS, TypeScript, and PostgreSQL/Prisma.' },
        { name: 'Browser & Application Security', category: 'cybersecurity', level: 'intermediate', description: 'Developing Manifest V3 security extensions (WebFoxShield), DLP/upload interceptors, RBAC, HMAC-SHA256 tokens, and Supabase RLS.' },
        { name: 'SOC Operations & CTFs', category: 'cybersecurity', level: 'intermediate', description: 'Cisco CyberOps Associate certified; active CTF competitor (UNI6CTF 2.0 #14/79, BLACKOUT CTF, RootAccess CTF).' },
        { name: 'Data Structures & Algorithms', category: 'software', level: 'intermediate', description: '700+ DSA problems solved with a peak LeetCode contest rating of 1888 and 118-day streak.' },
        { name: 'Computer Vision (OpenCV & YOLO)', category: 'ai', level: 'intermediate', description: 'Real-time multi-class vehicle detection, traffic density scoring, and cyber-physical verification pipelines (Securox).' },
        { name: 'Applied ML & Generative AI', category: 'ai', level: 'intermediate', description: 'Scikit-Learn & XGBoost pipelines, FastAPI inference endpoints, LLMs, and AWS Gen-AI Virtual Internship (Grade O).' },
        { name: '3D WebGL & Digital Twins', category: 'ai', level: 'intermediate', description: 'Integrating Three.js 3D WebGL engine visualizations with live telemetry and ML health predictions (SubAERO).' },
        { name: 'Real-Time Web & WebSockets', category: 'software', level: 'intermediate', description: 'Socket.IO bidirectional event synchronization for healthcare queues and live monitoring dashboards.' },
        { name: 'Cloud & DevOps Basics', category: 'software', level: 'intermediate', description: 'AWS Cloud Practitioner Essentials, Docker, Vercel, Railway, and Linux workflows.' }
    ],
    softSkills: [
        { name: 'Security-First Mindset', description: 'Approaching every system architecture with threat modeling, zero-trust principles, and secure coding standards.' },
        { name: 'Systemic & Algorithmic Thinking', description: 'Deconstructing complex engineering problems into optimal data structures and efficient execution logic.' },
        { name: 'Applied AI Innovation', description: 'Translating LLMs, ML regression models, and prompt engineering into high-impact real-world applications.' },
        { name: 'Hackathon Team Leadership', description: 'Guiding cross-functional engineering teams under tight deadlines to win national final titles (Top 8 Aerothon 2026).' },
        { name: 'Continuous Technical Mastery', description: 'Maintaining rigorous daily streak discipline, rapid adoption of cutting-edge frameworks, and hands-on research.' },
        { name: 'Crisis Management & Resilience', description: 'Debugging critical system anomalies, mitigating security vulnerabilities, and maintaining calm under peak stress.' },
        { name: 'Technical Communication', description: 'Articulating complex software architecture, security defense strategies, and AI metrics clearly to stakeholders.' },
        { name: 'Cross-Domain Synergy', description: 'Bridging 3D WebGL graphics, aerospace digital twins, cybersecurity defense, and full-stack web platforms.' }
    ],
    tools: [
        { name: 'Blender', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg', category: 'design' },
        { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', category: 'ide' },
        { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', category: 'devops' },
        { name: 'Postman', icon: 'https://cdn.simpleicons.org/postman', category: 'other' },
        { name: 'Git & GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', category: 'devops' },
        { name: 'Vercel', icon: 'https://cdn.simpleicons.org/vercel/ffffff', category: 'devops' },
        { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg', category: 'devops' },
        { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', category: 'design' },
        { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg', category: 'devops' },
        { name: 'Kali Linux', icon: 'https://cdn.simpleicons.org/kalilinux/ffffff', category: 'devops' },
    ],
    faqs: [
        {
            question: 'What is your current role and primary area of expertise?',
            answer: 'I am a Full-Stack Developer Intern at ThinkInfo Cybertech Private Limited building WebFoxShield, and a B.E. CSE (Cyber Security) student at Chennai Institute of Technology. My core focus is the intersection of Full-Stack Engineering (Next.js, React, NestJS, FastAPI, PostgreSQL) and Cybersecurity (browser security, AppSec, CyberOps, and CTFs).'
        },
        {
            question: 'What cybersecurity projects have you built?',
            answer: 'At ThinkInfo Cybertech I build WebFoxShield (real-time browser phishing, DLP, and malware upload protection). With Team Null Pointers at Smart Horizon 2026, I built the OpenCV + YOLO physical perception layer for Securox so the cyber-risk engine independently verifies real-world road conditions.'
        },
        {
            question: 'What full-stack and AI projects have you built?',
            answer: 'I shipped WearAgain (React Native/Expo Android APK + 20-table Supabase PostgreSQL with RLS), ROAMIQ AI (Next.js 16 + NestJS + Prisma deployed on Vercel & Railway), QueueCure AI, and served as Full-Stack Developer on SubAERO (Top 8 at HAL × IIT Indore Aerothon 2026).'
        },
        {
            question: 'What is your LeetCode and CTF profile?',
            answer: 'I have solved 706 DSA problems with a 1,870 LeetCode contest rating (Peak 1,888, Knight — Top 5.76% globally), and compete in CTFs (Rank #14/79 in UNI6CTF 2.0, BLACKOUT CTF 1980/2280, RootAccess CTF 2026).'
        }
    ],
    blogs: [
        {
            id: 'blog-subaero-tech',
            slug: 'building-subaero-digital-twin-threejs-fastapi',
            title: 'Building SubAERO: 3D Digital Twin & PHM Platform for HAL Tejas Engines',
            excerpt: 'How Team Null Pointers built a WebGL 3D engine simulator paired with multi-target ML regression for HAL Tejas jet engines at Aerothon 2026 — Top 8 Finalists nationwide.',
            content: 'SubAERO combines React 19/TypeScript telemetry dashboards, real-time WebGL rendering with Three.js, aero-thermal physics equations, and machine learning models in FastAPI to deliver component health tracking and RUL prediction.',
            image: '/certificate/aerothon-2026.jpg',
            date: '2026-08-08',
            category: '3D & AI Engineering',
            tags: ['React 19', 'Three.js', 'FastAPI', 'Machine Learning', 'Aerothon 2026'],
            author: {
                name: 'Nithish Bharathwaj N',
                avatar: '/images/nithish-photo.jpg'
            },
            readTime: '8 min read'
        },
        {
            id: 'blog-leetcode-journey',
            slug: 'reaching-1888-rating-leetcode-700-problems',
            title: 'My Journey to 1888 Peak LeetCode Rating & 706 DSA Problems Solved',
            excerpt: 'Key strategies, data structure patterns, and contest habits that helped me reach Knight (Top 5.76%), 1,888 peak rating, and 706 solved problems.',
            content: 'Consistent problem-solving requires mastering core data structures like Trees, Graphs, Dynamic Programming, and Two-Pointer techniques, combined with weekly contest reflection.',
            image: '/images/timeline-leetcode-cp.png',
            date: '2026-12-01',
            category: 'Competitive Programming',
            tags: ['LeetCode', 'Knight', 'Algorithms', 'DSA'],
            author: {
                name: 'Nithish Bharathwaj N',
                avatar: '/images/nithish-photo.jpg'
            },
            readTime: '6 min read'
        },
        {
            id: 'blog-wearagain',
            slug: 'shipping-wearagain-android-apk-supabase-rls',
            title: 'Shipping WearAgain: Expo Android APK & 20-Table Supabase RLS Backend',
            excerpt: 'How I built and shipped a personal wardrobe intelligence platform with a deterministic 6-factor outfit engine and Open-Meteo weather integration.',
            content: 'WearAgain combines React Native (Expo Router), Zustand, a 20-table PostgreSQL schema with strict Row-Level Security, and 15 Vitest unit test suites.',
            image: '/images/wearagain/01_home.png',
            date: '2026-12-01',
            category: 'Mobile & Full-Stack',
            tags: ['React Native', 'Expo', 'Supabase', 'PostgreSQL', 'RLS'],
            author: {
                name: 'Nithish Bharathwaj N',
                avatar: '/images/nithish-photo.jpg'
            },
            readTime: '6 min read'
        },
        {
            id: 'blog-roamiq-ai',
            slug: 'building-roamiq-ai-travel-platform',
            title: 'Building ROAMIQ AI: Full-Stack Travel Intelligence with Next.js 16 & NestJS',
            excerpt: 'Architecting a pnpm/Turborepo travel platform with AI Copilot itineraries, 3D Earth discovery, Prisma/PostgreSQL, and Supabase Auth.',
            content: 'ROAMIQ AI pairs a Next.js 16 + TanStack Query frontend on Vercel with a NestJS + Prisma + PostgreSQL backend on Railway for collaborative trip planning.',
            image: '/images/voyage-preview.jpg',
            date: '2026-11-30',
            category: 'AI & Full-Stack',
            tags: ['Next.js 16', 'NestJS', 'Prisma', 'PostgreSQL', 'ROAMIQ AI'],
            author: {
                name: 'Nithish Bharathwaj N',
                avatar: '/images/nithish-photo.jpg'
            },
            readTime: '5 min read'
        },
        {
            id: 'blog-securox',
            slug: 'building-securox-computer-vision-traffic-perception',
            title: 'Securox: Building the OpenCV & YOLO Physical Perception Layer',
            excerpt: 'How I built an independent computer-vision perception pipeline for Smart Horizon 2026 so an AI cyber-risk engine never blindly trusts a digital traffic controller.',
            content: 'Using OpenCV and YOLO object detection, the perception layer verifies real-world vehicle counts, traffic density, queue-length anomalies, and emergency vehicles via a structured Traffic Event API.',
            image: '/certificate/smart-horizon-2026.jpg',
            date: '2026-09-05',
            category: 'Cybersecurity & Vision',
            tags: ['OpenCV', 'YOLO', 'Cybersecurity', 'FastAPI', 'Smart Horizon 2026'],
            author: {
                name: 'Nithish Bharathwaj N',
                avatar: '/images/nithish-photo.jpg'
            },
            readTime: '7 min read'
        },
        {
            id: 'blog-ctf-reverse',
            slug: 'ctf-secops-cyberops-associate-learnings',
            title: 'From CTFs to SecOps: Lessons from Cisco CyberOps & UNI6CTF 2.0',
            excerpt: 'What shifted in my thinking between solving isolated CTF challenges and understanding real-world SOC monitoring, host/network correlation, and incident response.',
            content: 'Combining Cisco CyberOps Associate fundamentals with live CTF competitions like UNI6CTF 2.0 (Rank #14/79) and BLACKOUT CTF (1980/2280).',
            image: '/certificate/uni6ctf-2.png',
            date: '2026-11-15',
            category: 'CTF & SecOps',
            tags: ['CyberOps', 'SecOps', 'CTF', 'Incident Response', 'Cybersecurity'],
            author: {
                name: 'Nithish Bharathwaj N',
                avatar: '/images/nithish-photo.jpg'
            },
            readTime: '8 min read'
        }
    ],
    gallery: [
        {
            id: 'gal-subaero',
            title: 'SubAERO — Aerothon 2026 Top 8',
            description: 'HAL × IIT Indore Aerothon 2026 Final Offline Round & 3D Digital Twin.',
            date: '2026',
            type: 'image',
            url: '/certificate/aerothon-2026.jpg',
            category: 'Projects'
        },
        {
            id: 'gal-roamiq',
            title: 'ROAMIQ AI Travel Intelligence',
            description: 'Full-stack AI travel itinerary & 3D Earth discovery platform.',
            date: '2026',
            type: 'image',
            url: '/images/voyage-preview.jpg',
            category: 'Projects'
        },
        {
            id: 'gal-queuecure',
            title: 'Queue Cure Hospital Management',
            description: 'Smart healthcare queue estimation and token tracking system.',
            date: '2025',
            type: 'image',
            url: '/images/queuecure-preview.jpg',
            category: 'Projects'
        },
        {
            id: 'gal-nithish-about',
            title: 'Nithish Bharathwaj N',
            description: 'Computer Science (Cyber Security) Student — Cybersecurity Engineer, AI Engineer & Full-Stack Developer.',
            date: '2026',
            type: 'image',
            url: '/images/nithish-about.jpg',
            category: 'About'
        }
    ]
};
