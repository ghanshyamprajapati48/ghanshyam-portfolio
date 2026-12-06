/**
 * Centralized resume & portfolio configuration for Ghanshyam Prajapati.
 * All facts below are sourced directly from Ghanshyam's resume and profile details.
 *
 * NOTE ON LINKS:
 * Add your exact public URLs below (e.g., "https://github.com/your-username")
 * whenever ready. Until set, buttons gracefully open a quick-contact / preview
 * modal instead of pointing to placeholder or guessed URLs.
 */
export const portfolioData = {
  profile: {
    name: "Ghanshyam Prajapati",
    initials: "GP",
    location: "Ghaziabad, Uttar Pradesh, India",
    email: "ghanshyamprajapati4848@gmail.com",
    phone: "+91-7052867016",
    availability: "Open to Opportunities",
    roles: [
      "MERN Stack Developer",
      "Full Stack Developer",
      "Software Engineer",
      "Data Analyst",
    ],
    tagline:
      "Building scalable web applications and turning ideas into real-world products.",
    targetRoles: [
      "Full Stack Developer",
      "Backend Developer",
      "Frontend Developer",
      "SDE-1",
      "Data Analyst",
    ],
  },

  socialLinks: {
    github: "https://github.com/ghanshyamprajapati48",
    linkedin: "https://www.linkedin.com/in/ghanshyam-prajapati-ab5710266",
    leetcode: "https://leetcode.com/u/ghanshyam_prajapati/",
  },

  about: {
    headline:
      "Engineering resilient full-stack systems, intuitive interfaces, and data-driven solutions.",
    paragraphs: [
      "I am a recent B.Tech Computer Science and Engineering graduate (Nitra Technical Campus, A.K.T.U.) and MERN Stack Developer with hands-on experience building and deploying production-ready web applications from database schema design to polished UI.",
      "Across my projects and internship, I have architected 30+ RESTful API endpoints, implemented JWT and Google OAuth 2.0 authentication flows, modeled relational and NoSQL databases, and integrated third-party services including Razorpay, Cloudinary, and the Gemini API.",
      "Alongside full-stack engineering, I bring Data Analyst capabilities—using SQL, structured data modeling, and exploratory analysis to turn raw operational and product data into clear insights. I am deeply interested in scalable backend architectures, data-informed products, and AI-powered applications.",
    ],
    highlights: [
      { label: "REST Endpoints Architected", value: "30+", detail: "EduSphere MERN API" },
      { label: "DSA Problems Solved", value: "350+", detail: "LeetCode & Coding Platforms" },
      { label: "Role Dashboards Built", value: "3", detail: "Admin, Educator, Student" },
      { label: "B.Tech CSE (2022–2026)", value: "7.19", detail: "CGPA · A.K.T.U." },
    ],
  },

  skillGroups: [
    {
      id: "languages",
      category: "Languages",
      accent: "sky",
      description: "Core programming and query languages for systems, web, and data.",
      skills: [
        { name: "JavaScript", level: "Primary Stack" },
        { name: "C++", level: "DSA & Problem Solving" },
        { name: "C", level: "Foundations" },
        { name: "SQL", level: "Queries & Analytics" },
      ],
    },
    {
      id: "frontend",
      category: "Frontend",
      accent: "indigo",
      description: "Component-driven interfaces, state architecture, and responsive styling.",
      skills: [
        { name: "React.js", level: "SPA & Hooks" },
        { name: "Redux Toolkit", level: "State Management" },
        { name: "Tailwind CSS", level: "Design Systems" },
        { name: "HTML5", level: "Semantic Markup" },
        { name: "CSS3", level: "Responsive Layouts" },
      ],
    },
    {
      id: "backend",
      category: "Backend",
      accent: "emerald",
      description: "Secure, modular APIs with role-based access control and middleware.",
      skills: [
        { name: "Node.js", level: "Runtime" },
        { name: "Express.js", level: "REST Architecture" },
        { name: "REST APIs", level: "30+ Endpoints" },
        { name: "JWT Authentication", level: "Token Security" },
        { name: "Authorization", level: "RBAC Middleware" },
      ],
    },
    {
      id: "database",
      category: "Database",
      accent: "cyan",
      description: "Normalized schemas, indexing, and efficient document relationships.",
      skills: [
        { name: "MongoDB", level: "NoSQL Store" },
        { name: "Mongoose", level: "Schema Modeling" },
      ],
    },
    {
      id: "data-analytics",
      category: "Data Analyst",
      accent: "amber",
      description: "Transforming raw datasets into structured queries, metrics, and actionable insights.",
      skills: [
        { name: "SQL Analytics", level: "Joins & Aggregations" },
        { name: "Data Cleaning", level: "Wrangling & QA" },
        { name: "Exploratory Data Analysis", level: "Pattern Discovery" },
        { name: "Data Modeling", level: "Normalized Schemas" },
        { name: "KPI & Metrics Reporting", level: "Product Insights" },
      ],
    },
    {
      id: "integrations",
      category: "Integrations",
      accent: "violet",
      description: "Production third-party services for auth, payments, media, and AI.",
      skills: [
        { name: "Google OAuth 2.0", level: "Federated Auth" },
        { name: "Razorpay", level: "Payment Verification" },
        { name: "Cloudinary", level: "Video & Image CDN" },
        { name: "Gemini API", level: "AI Voice Assistant" },
      ],
    },
    {
      id: "tools",
      category: "Tools",
      accent: "slate",
      description: "Version control, API testing, AI-assisted engineering, and deployment.",
      skills: [
        { name: "Git", level: "Version Control" },
        { name: "GitHub", level: "Collaboration" },
        { name: "Postman", level: "API Testing" },
        { name: "VS Code", level: "IDE" },
        { name: "Cursor", level: "AI Dev Workflow" },
        { name: "Antigravity", level: "AI Dev Workflow" },
        { name: "MongoDB Compass", level: "DB Inspection" },
        { name: "Render", level: "Backend Hosting" },
        { name: "Vercel", level: "Frontend Hosting" },
      ],
    },
  ],

  projects: [
    {
      id: "edusphere",
      slug: "edusphere",
      title: "EduSphere – AI-Powered Course Marketplace",
      subtitle: "Role-Based Full-Stack EdTech Platform",
      category: "Full Stack · AI · Payments",
      summary:
        "Architected a production-grade MERN EdTech marketplace featuring three distinct role-based dashboards (Admin, Educator, Student), 30+ RESTful API endpoints, Razorpay transaction verification, Cloudinary media delivery, and an in-app Gemini AI voice assistant.",
      techStack: [
        "React",
        "Redux Toolkit",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Razorpay",
        "Cloudinary",
        "Gemini API",
        "Render",
      ],
      features: [
        "Three role-based dashboards: Admin, Educator, and Student with JWT route protection and middleware authorization",
        "Designed and implemented 30+ RESTful API endpoints in Express.js with normalized Mongoose schemas for courses, users, transactions, and reviews",
        "Engineered secure authentication supporting email/password login, Google OAuth 2.0, and JWT-based forgot/reset password flows with encrypted token handling",
        "Integrated Razorpay for end-to-end payment processing with server-side transaction verification",
        "Integrated Cloudinary for scalable video lecture and course thumbnail storage and delivery",
        "Built an in-app AI voice assistant powered by the Gemini API to guide learners",
      ],
      metrics: [
        { label: "API Endpoints", value: "30+" },
        { label: "User Roles", value: "3 Dashboards" },
        { label: "Auth Flows", value: "JWT + OAuth 2.0" },
      ],
      links: {
        live: "https://edusphere-1-6oca.onrender.com/",
        github: "https://github.com/ghanshyamprajapati48/EduSphere",
      },
      previewType: "edusphere",
    },
    {
      id: "food-discovery",
      slug: "food-discovery",
      title: "Food Discovery Short Video Application",
      subtitle: "Reels-Style Culinary Discovery Platform",
      category: "MERN Stack · Media Feed",
      summary:
        "Built a mobile-first, reels-style short video application for food discovery with JWT authentication, creator video uploads, real-time Like & Save engagement workflows, and responsive RESTful API integration.",
      techStack: [
        "React",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
      ],
      features: [
        "Reels-style vertical short video feed crafted for fast mobile and desktop food discovery",
        "JWT-based user authentication and protected session state",
        "Creator video upload workflow backed by RESTful Express.js endpoints",
        "Interactive Like and Save functionality persisted in MongoDB via Mongoose schemas",
        "Responsive UI adapted cleanly across mobile, tablet, and desktop viewports",
        "Modular RESTful APIs separating authentication, media feed, and user engagement logic",
      ],
      metrics: [
        { label: "Experience", value: "Reels UI" },
        { label: "Security", value: "JWT Auth" },
        { label: "Actions", value: "Upload · Like · Save" },
      ],
      links: {
        live: null,
        github: "https://github.com/ghanshyamprajapati48/food-discovery-short-video",
      },
      previewType: "food-discovery",
    },
  ],

  experience: [
    {
      id: "blockseblock",
      role: "Blockchain Intern",
      organization: "BlockseBlock",
      period: "July 2025 – August 2025",
      location: "Remote / Internship",
      type: "Internship",
      highlights: [
        "Contributed to a decentralized healthcare platform built on the Internet Computer Protocol (ICP) Blockchain.",
        "Integrated smart contracts to connect frontend application logic with on-chain data.",
        "Developed responsive UI components and tested frontend functionality throughout the sprint cycle.",
      ],
      tags: ["ICP Blockchain", "Smart Contracts", "Frontend Integration", "UI Testing"],
    },
  ],

  education: [
    {
      id: "btech",
      degree: "B.Tech – Computer Science and Engineering",
      institution: "Nitra Technical Campus (A.K.T.U.)",
      location: "Ghaziabad, India",
      period: "2022 – 2026",
      score: "CGPA: 7.19",
      highlights: [
        "Core coursework in Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, and Software Engineering.",
        "Active competitive programmer and hackathon participant (IIIT Delhi & BuildWithDelhi).",
      ],
    },
    {
      id: "senior-secondary",
      degree: "Senior Secondary (P.C.M.) – CBSE Board",
      institution: "Suryabadan Vidyapeeth School",
      location: "Ballia, India",
      period: "2020 – 2021",
      score: "74.6%",
      highlights: ["Physics, Chemistry, and Mathematics stream."],
    },
    {
      id: "secondary",
      degree: "Secondary – CBSE Board",
      institution: "Devasthaly Vidyapeeth Ballia",
      location: "Ballia, India",
      period: "2018 – 2019",
      score: "81%",
      highlights: ["Strong academic foundation in mathematics and sciences."],
    },
  ],

  achievements: [
    {
      id: "leetcode-350",
      count: 350,
      suffix: "+",
      title: "LeetCode Problems Solved",
      subtitle: "Data Structures & Algorithms",
      description:
        "Consistent problem-solving across arrays, strings, recursion, trees, graphs, dynamic programming, and SQL queries using C++ and JavaScript.",
      badge: "DSA Milestone",
    },
    {
      id: "iiit-delhi",
      count: 24,
      suffix: "h+",
      displayLabel: "CyFuse",
      title: "IIIT Delhi Hackathon Participant",
      subtitle: "CyFuse Hackathon · IIIT Delhi",
      description:
        "Collaborated under tight hackathon deadlines to architect, build, and pitch a working technical prototype at IIIT Delhi.",
      badge: "Hackathon",
    },
    {
      id: "buildwithdelhi",
      count: 1,
      suffix: "",
      displayLabel: "BWD",
      title: "BuildWithDelhi Hackathon Participant",
      subtitle: "Community Builder Event",
      description:
        "Engaged with Delhi NCR developers to rapidly design and ship product features in a competitive team sprint.",
      badge: "Hackathon",
    },
  ],

  dsaFocusAreas: [
    { topic: "Arrays, Hashing & Two Pointers", language: "C++ / JS" },
    { topic: "Trees, Graphs & BFS / DFS", language: "C++" },
    { topic: "Dynamic Programming & Greedy", language: "C++" },
    { topic: "Stacks, Queues & Linked Lists", language: "C++ / JS" },
    { topic: "SQL Joins, Subqueries & Aggregations", language: "SQL" },
    { topic: "Sliding Window & Binary Search", language: "C++" },
  ],

  certifications: [
    {
      id: "udemy-cpp",
      title: "C++ Certification Course",
      issuer: "Udemy",
      category: "Programming",
      description:
        "Comprehensive C++ programming covering OOP, STL containers, memory concepts, and algorithmic problem solving.",
    },
    {
      id: "cognifyz-fsd",
      title: "Full Stack Development Internship Certificate",
      issuer: "Cognifyz",
      category: "Full Stack",
      description:
        "Recognized for completing full-stack web development tasks spanning frontend interfaces and backend logic.",
    },
    {
      id: "blockseblock-icp",
      title: "Internship on ICP Blockchain",
      issuer: "BlockseBlock",
      category: "Web3 / Blockchain",
      description:
        "Awarded for building and testing frontend integrations with ICP Blockchain smart contracts for decentralized healthcare.",
    },
    {
      id: "iiitd-cyfuse",
      title: "CyFuse Hackathon Certificate",
      issuer: "IIIT Delhi",
      category: "Hackathon",
      description:
        "Participation in CyFuse Hackathon organized by IIIT Delhi, building rapid real-world engineering solutions.",
    },
  ],
};
