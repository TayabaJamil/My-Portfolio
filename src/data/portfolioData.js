export const PROFILE = {
  name: 'TAYABA JAMIL',
  firstName: 'TAYABA',
  lastName: 'JAMIL',
  role: 'Full Stack & Java Backend Developer',
  subRole: 'Spring Boot • MERN Stack • n8n & Gemini AI Automation',
  location: 'Lahore, Pakistan',
  availability: 'Available for Full-Stack & Backend Roles',
  email: 'tayaba.256@gmail.com',
  phone: '+92 301 9453276',
  whatsappUrl: 'https://wa.me/923019453276',
  linkedinUrl: 'https://linkedin.com/in/tayaba-jamil-a903b9284',
  linkedinDisplay: 'linkedin.com/in/tayaba-jamil-a903b9284',
  githubUrl: 'https://github.com/TayabaJamil',
  githubDisplay: 'github.com/TayabaJamil',
  avatarImage: '/images/tayaba-avatar.png',
};

export const VOICE_SCRIPTS = {
  intro: {
    label: 'Introduction',
    action: 'waving',
    badge: 'Introducing Tayaba',
    text: "Hello and welcome! I am Tayaba Jamil's AI portfolio guide. Tayaba is a Full Stack and Java Backend Developer with over one year of hands-on experience building enterprise Spring Boot APIs at OneZapp, luxury MERN web applications deployed live on Render, and intelligent n8n workflows powered by Google Gemini AI. Drag me around or click any section to hear me walk you through her work!",
  },
  about: {
    label: 'About Me',
    action: 'explaining',
    badge: 'Career Snapshot',
    text: 'Tayaba blends reliable enterprise backend engineering in Java and Spring Boot with refined, minimalist full-stack craftsmanship in React, Node, and MongoDB. From fintech Maker-Checker approval flows to n8n AI pipelines, she turns complex business requirements into calm, production-ready software.',
  },
  experience: {
    label: 'Experience',
    action: 'presenting',
    badge: 'Career Timeline',
    text: 'Tayaba brings one year of combined professional experience. As a Java Backend Developer at OneZapp E Processing System, she engineered Spring Boot REST APIs, validated Jazz Subscription integrations across six status codes, tested Maker-Checker flows, and traced production logs. Previously, she completed a two-month internship at ISPR managing digital media schedules and stakeholder communication.',
  },
  projects: {
    label: 'Projects',
    action: 'showcasing',
    badge: 'Featured Builds',
    text: 'Here are Tayaba’s live deployed platforms and automation systems: Velvet and Whisk artisan bakery, Noorelle fine jewelry, Avoren luxury women’s fashion on MERN, a full retail POS system with Udhaar ledger, plus n8n AI Resume Analyzer and Jira-Slack automation tools.',
  },
  skills: {
    label: 'Tech Stack',
    action: 'analyzing',
    badge: 'Technical Arsenal',
    text: 'Her core stack spans Java, Spring Boot, SQL, and the complete MERN stack alongside HTML, CSS, Tailwind, and Bootstrap. On the integration side, she builds with Feign Client, Retrofit 2, OkHttp, Webhooks, n8n, Google Gemini AI, Jira, and Git in Agile Scrum teams.',
  },
  certifications: {
    label: 'Certifications',
    action: 'celebrating',
    badge: 'Verified Credentials',
    text: 'Tayaba holds two NAVTTC-recognized certifications: the Huawei Artificial Intelligence Course from the International Skill Development Institute, and the Full Stack Development Course from Metawise Technologies.',
  },
  contact: {
    label: 'Contact',
    action: 'inviting',
    badge: 'Let’s Connect',
    text: 'Ready to collaborate on a backend architecture, full-stack product, or AI workflow? You can reach Tayaba directly via email at tayaba.256@gmail.com, on WhatsApp at +92 301 9453276, or connect through LinkedIn and GitHub.',
  },
};

export const EXPERIENCES = [
  {
    id: 'onezapp',
    role: 'Java Backend Developer',
    company: 'OneZapp — E Processing System',
    location: 'Lahore, PK',
    period: 'Dec 2025 – Sep 2026',
    type: 'Full-Time Engineering',
    voiceText:
      'At OneZapp E Processing System in Lahore, Tayaba worked as a Java Backend Developer from December 2025 to September 2026. She built Spring Boot REST APIs, integrated external services with Feign Client, Retrofit 2, and OkHttp, validated six Jazz Subscription status codes, tested Maker-Checker approval alerts, and led log-based debugging in an Agile Scrum team.',
    highlights: [
      'Developed backend features and REST APIs in Java and Spring Boot, built API integrations using Feign Client, Retrofit 2, and OkHttp, and managed Git feature branches and merges.',
      'Validated the Jazz Subscription API integration against requirements, testing 6 distinct subscriber status codes and edge cases, and verified features such as bulk beneficiary delete across regression scenarios before release.',
      'Tested role-based approval flows in the Maker Checker process and verified asynchronous email alerts on submission, approval, and rejection.',
      'Tracked defects from report to resolution in Jira, coordinating fixes between development and testing teams and keeping defect documentation up to date.',
      'Investigated production issues through log-based error tracing to identify root causes and support faster, more stable fixes.',
      'Worked in an Agile/Scrum team to gather requirements, plan sprints, and report status and blockers in standups and sprint reviews.',
    ],
    tags: ['Java', 'Spring Boot', 'Feign Client', 'Retrofit 2', 'OkHttp', 'Jira', 'Agile/Scrum'],
  },
  {
    id: 'ispr',
    role: 'Digital Media & Communications Intern',
    company: 'ISPR Internship',
    location: 'Pakistan',
    period: 'Jul 2025 – Aug 2025',
    type: '2-Month Internship',
    voiceText:
      'During her two-month internship at ISPR from July to August 2025, Tayaba planned digital content schedules, monitored media trends, verified published output for accuracy, and supported cross-team stakeholder communication.',
    highlights: [
      'Planned digital content schedules, monitored media trends, and checked output for accuracy while supporting communication between stakeholders.',
    ],
    tags: ['Digital Strategy', 'Content Scheduling', 'Quality Verification', 'Stakeholder Comms'],
  },
];

export const PROJECTS = [
  {
    id: 'velvet-whisk',
    title: 'Velvet & Whisk',
    subtitle: 'Artisan Bakery Storefront & Order Studio',
    category: 'web',
    badge: 'Live on Render',
    liveUrl: 'https://velvetandwhisk.onrender.com/',
    image: '/images/projects/velvet-whisk.png',
    visualTheme: 'bakery',
    stack: ['React (Vite)', 'Node.js', 'Express', 'SQLite', 'JWT Auth', 'Easypaisa / JazzCash'],
    description:
      'Full-stack artisan bakery e-commerce platform featuring product catalog management, custom cake ordering, Easypaisa/JazzCash/COD payment verification, and a built-in admin photo studio.',
    metrics: ['110+ Product Catalogue', 'Wallet & COD Checkout', 'Admin Photo Manager'],
    voiceText:
      'Velvet and Whisk is a full-stack bakery store built with React Vite, Node Express, and SQLite. It supports JWT customer accounts, Cash on Delivery, Easypaisa and JazzCash payment verification, and an admin photo studio for managing bakery products.',
  },
  {
    id: 'noorelle',
    title: 'Noorélle',
    subtitle: 'Fine Jewelry, Made to Be Kept',
    category: 'web',
    badge: 'Live on Render',
    liveUrl: 'https://noorelle.onrender.com/',
    image: '/images/projects/noorelle.png',
    visualTheme: 'jewelry',
    stack: ['React', 'Node.js', 'Express', 'Modern CSS', 'Responsive UI'],
    description:
      'Refined fine jewelry storefront designed around luminous editorial showcases, curated luxury collections, and frictionless mobile-first browsing for rings, necklaces, and bespoke pieces.',
    metrics: ['Editorial Showcase', 'Curated Collections', 'Luxury UI Craft'],
    voiceText:
      'Noorelle is a luxury fine jewelry website deployed live on Render. It focuses on editorial luxury presentation, delicate product curation, and a seamless boutique shopping journey across desktop and mobile.',
  },
  {
    id: 'avoren',
    title: 'AVORÉN',
    subtitle: 'Luxury Women’s Fashion MERN Platform',
    category: 'web',
    badge: 'Live on Render',
    liveUrl: 'https://avoren.onrender.com/',
    image: '/images/projects/avoren.png',
    visualTheme: 'fashion',
    stack: ['MongoDB', 'Express', 'React (Vite)', 'Node.js', 'Framer Motion', 'Helmet & Bcrypt'],
    description:
      'Enterprise-grade MERN women’s fashion store with 200 seeded products across 4 collections, atomic stock reservation, multi-payment proof uploads, Framer Motion transitions, and a full /admin analytics dashboard.',
    metrics: ['200 Demo Products', '30-Day Revenue Chart', 'Atomic Stock Control'],
    voiceText:
      'Avoren is a complete MERN stack luxury women’s fashion store featuring 200 catalog products across Clothing, Shoes, Bags, and Accessories, Framer Motion animations, payment proof uploads, and a full admin dashboard with revenue analytics.',
  },
  {
    id: 'pos-system',
    title: 'Retail POS System',
    subtitle: 'Point-of-Sale, Inventory & Udhaar Ledger',
    category: 'web',
    badge: 'Live on Render',
    liveUrl: 'https://pos-ofdq.onrender.com/',
    image: '/images/projects/pos-system.png',
    visualTheme: 'pos',
    stack: ['Node.js', 'Express', 'SQLite', 'JWT Roles', '80mm Thermal Print', 'REST API'],
    description:
      'High-speed retail POS built for multi-counter shops: F2/F9 keyboard shortcuts, barcode scanning, split payments, customer Udhaar credit ledger, 80mm thermal receipts, admin/cashier RBAC, and one-click DB backup.',
    metrics: ['F2/F9 Fast Checkout', 'Udhaar Credit Ledger', 'Role-Based Security'],
    voiceText:
      'The Retail POS System is a fast point-of-sale web application powered by Node, Express, and SQLite. It includes barcode scanning, split payments, customer credit Udhaar tracking, 80 millimeter thermal receipt printing, and strict admin-cashier role permissions.',
  },
  {
    id: 'chard-restaurant',
    title: "CHAR'D — Restaurant Web App",
    subtitle: 'Next.js Interactive Smash Burger Showcase & Ordering UI',
    category: 'web',
    badge: 'Live on Netlify',
    liveUrl: 'https://6b0ac3c83d7645f2b65bc066--chardrestaurant.netlify.app/',
    repoUrl: 'https://github.com/TayabaJamil/restaurant-webapp',
    image: '/images/projects/chard-restaurant.jpg',
    visualTheme: 'restaurant',
    stack: ['Next.js', 'React.js', 'JavaScript', 'CSS', 'Netlify'],
    description:
      "Modern, responsive restaurant web application built with Next.js for CHAR'D Lahore, featuring a deconstructed six-layer burger showcase, story, menu, branches, and online ordering bag.",
    metrics: ['Next.js Web App', '6-Layer Burger Hero', 'Responsive Ordering UI'],
    voiceText:
      "Char'd Restaurant is a modern responsive web application built with Next.js, React, JavaScript, and CSS, deployed live on Netlify. It showcases a dramatic six-layer deconstructed burger hero alongside story, menu, branches, and ordering bag pages.",
  },
  {
    id: 'scoop-pal',
    title: 'Scoop Pal',
    subtitle: 'Interactive Ice Cream & Shake Parlour Web App',
    category: 'web',
    badge: 'Live on Netlify',
    liveUrl: 'https://scooppal.netlify.app/',
    image: '/images/projects/scoop-pal.jpg',
    visualTheme: 'parlour',
    stack: ['React', 'Interactive Canvas', 'Responsive UI', 'Order Bag', 'Netlify'],
    description:
      'Desktop- and mobile-friendly interactive ice cream and shake parlour featuring a tactile top-down sundae counter with coral glove cursor, live sauce squeeze bottles, waffle/shake sides, thermal receipt checkout, dietary Menu filters, catering inquiry form, and FAQs.',
    metrics: ['Build-a-Bowl Counter', 'Thermal Receipt Checkout', 'Dietary Filters & Catering'],
    voiceText:
      'Scoop Pal is an interactive ice cream and shake parlour web app deployed on Netlify. Visitors can open the parlour box on a tactile stainless-steel counter, scoop bases, drizzle live sauces onto the cup canvas, add mini shakes or waffles, and check out through a thermal receipt or shared order bag.',
  },
  {
    id: 'automotos',
    title: 'AutoMotos',
    subtitle: 'Supercars & Sportbikes Interactive Spec Showcase',
    category: 'web',
    badge: 'Live on Netlify',
    liveUrl: 'https://automotorsam.netlify.app/',
    image: '/images/projects/automotos.jpg',
    visualTheme: 'automotive',
    stack: ['JavaScript', 'HTML5 & CSS3', 'Interactive Carousel', 'Responsive UI', 'Netlify'],
    description:
      'High-impact automotive showcase featuring an interactive vehicle carousel across supercars and sportbikes, All/Bikes/Cars spec filters, and live performance telemetry covering range, top speed, acceleration, cooling, engine layout, and seating.',
    metrics: ['Cars & Bikes Carousel', 'Live Spec Filters', 'Performance Telemetry'],
    voiceText:
      'AutoMotos is a bold supercar and sportbike showcase deployed live on Netlify. It pairs an interactive vehicle carousel with instant All, Bikes, and Cars filters displaying top speed, acceleration, cooling, and engine layout details.',
  },
  {
    id: 'espresso-coffee',
    title: 'Espresso — 3D Coffee Experience',
    subtitle: 'Interactive 3D Scroll-Story & Ordering Drawer',
    category: 'web',
    badge: 'Live on Netlify',
    liveUrl: 'https://espressocoffe.netlify.app/',
    image: '/images/projects/espresso.jpg',
    visualTheme: 'coffee',
    stack: ['Three.js', 'Lenis Scroll', 'JavaScript', 'HTML5 & CSS3', 'Netlify'],
    description:
      '4-stage scroll-scrubbed 3D cup landing page built with Three.js and Lenis smooth scroll: drag-to-spin 3D cup with floating coffee beans, espresso crema pour, steamed milk layer, rosetta foam art, rising 3D steam, butter cookies on saucer, and an Order & Bag drawer with itemized receipts.',
    metrics: ['4-Stage 3D Cup Scroll', 'Three.js × Lenis', 'Interactive Bag & Receipt'],
    voiceText:
      'Espresso is a four-stage 3D scroll-story coffee landing page built with Three.js and Lenis and deployed on Netlify. Visitors can spin the 3D cup, scroll through espresso and steamed milk pours up to butter cookies on a saucer, and place customized orders through the slide-over bag drawer.',
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    subtitle: 'Client Project — Automated AI Screening Pipeline',
    category: 'automation',
    badge: 'AI Workflow',
    liveUrl: null,
    image: null,
    visualTheme: 'ai-pipeline',
    stack: ['n8n', 'Google Gemini AI', 'Webhooks', 'Gmail', 'Google Sheets'],
    description:
      'Automated client recruitment workflow that ingests resume PDFs via webhook, evaluates and scores candidate fit using Google Gemini AI, dispatches formatted reports via Gmail, and logs structured analytics in Google Sheets.',
    metrics: ['Webhook PDF Ingestion', 'Gemini AI Scoring', 'Auto Gmail & Sheets'],
    voiceText:
      'AI Resume Analyzer is a client automation built with n8n and Google Gemini AI. Whenever a resume PDF arrives via webhook, Gemini scores the candidate, emails a structured evaluation report via Gmail, and logs the results automatically in Google Sheets.',
  },
  {
    id: 'bug-resolution-bot',
    title: 'Bug Resolution Notification System',
    subtitle: 'Automated QA Retest Orchestration',
    category: 'automation',
    badge: 'DevOps Flow',
    liveUrl: null,
    image: null,
    visualTheme: 'jira-slack',
    stack: ['n8n', 'Jira', 'Slack', 'Webhooks'],
    description:
      'Integrated Jira and Slack automation that detects resolved bug tickets, automatically spins up structured QA retest tasks so zero fixes slip through regression, and broadcasts live team notifications.',
    metrics: ['Zero Missed Retests', 'Jira-Slack Sync', 'Team-Wide Rollout'],
    voiceText:
      'The Bug Resolution Notification System connects Jira and Slack through n8n. As soon as a developer resolves a bug, it automatically generates a dedicated retest ticket and notifies the QA team on Slack so no fix is ever missed.',
  },
  {
    id: 'onezapp-sprint',
    title: 'OneZapp Sprint & Release Coordination',
    subtitle: 'Multi-Branch Enterprise Agile Delivery',
    category: 'automation',
    badge: 'Enterprise Agile',
    liveUrl: null,
    image: null,
    visualTheme: 'sprint-ops',
    stack: ['Jira', 'Git', 'SourceTree', 'Agile / Scrum'],
    description:
      'Coordinated sprint backlogs, feature branch lifecycles, defect triage, and release readiness checkpoints across concurrent fintech backend workstreams at OneZapp.',
    metrics: ['Multi-Branch Git', 'Sprint Backlog Control', 'Release Readiness'],
    voiceText:
      'At OneZapp, Tayaba coordinated sprint backlogs and release timelines across multiple Git feature branches using Jira and Agile workflows, keeping development and QA aligned on every release.',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages & Frameworks',
    accent: 'Core Engineering',
    items: [
      'Java',
      'Spring Boot',
      'Next.js',
      'MERN Stack',
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'SQL / SQLite',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'Bootstrap',
    ],
    voiceText:
      'In Languages and Frameworks, Tayaba works across Java, Spring Boot, SQL, and the complete MERN stack—MongoDB, Express, React, and Node—along with JavaScript, HTML5, CSS3, Tailwind CSS, and Bootstrap.',
  },
  {
    id: 'apis',
    title: 'APIs & Integrations',
    accent: 'Service Connectivity',
    items: ['REST APIs', 'Feign Client', 'Retrofit 2', 'OkHttp', 'Webhooks', 'JWT Authentication'],
    voiceText:
      'For APIs and Integrations, she builds and consumes production REST APIs using Spring Feign Client, Retrofit 2, OkHttp, Webhooks, and secure JWT authentication.',
  },
  {
    id: 'tools',
    title: 'Tools & AI Automation',
    accent: 'Workflow & Debugging',
    items: [
      'n8n',
      'Google Gemini AI',
      'Git & SourceTree',
      'Jira',
      'Slack',
      'Google Sheets',
      'IntelliJ IDEA',
      'Mobile Xtreme (Logs)',
      'VS Code',
    ],
    voiceText:
      'Her daily toolkit includes n8n and Google Gemini AI for workflow automation, IntelliJ IDEA and VS Code for development, Git and SourceTree for version control, Jira and Slack for collaboration, and Mobile Xtreme for log analysis.',
  },
  {
    id: 'practices',
    title: 'Engineering Practices',
    accent: 'Quality & Delivery',
    items: [
      'Agile & Scrum',
      'SDLC & STLC',
      'Sprint Planning',
      'Requirements Analysis',
      'Regression Testing',
      'Manual Testing',
      'Defect Tracking',
      'Log-Based Debugging',
    ],
    voiceText:
      'Her engineering practices cover Agile Scrum delivery, SDLC and STLC lifecycles, sprint planning, requirements analysis, regression testing, defect tracking, and root-cause log debugging.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'huawei-ai',
    title: 'Huawei Artificial Intelligence Course (NAVTTC)',
    issuer: 'International Skill Development Institute',
    tag: 'Artificial Intelligence',
    year: 'NAVTTC Certified',
  },
  {
    id: 'navttc-fullstack',
    title: 'Full Stack Development Course (NAVTTC)',
    issuer: 'Metawise Technologies',
    tag: 'Full Stack Engineering',
    year: 'NAVTTC Certified',
  },
];

export const TECH_MARQUEE = [
  'JAVA',
  'SPRING BOOT',
  'NEXT.JS',
  'REACT.JS',
  'NODE.JS',
  'MONGODB',
  'SQL',
  'FEIGN CLIENT',
  'RETROFIT 2',
  'N8N AUTOMATION',
  'GEMINI AI',
  'TAILWIND CSS',
  'REST APIS',
  'AGILE SCRUM',
  'JIRA',
];
