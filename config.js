/* ============================================
   PORTFOLIO CONFIG — EDIT THIS FILE TO UPDATE
   ============================================
   
   ✏️  TO UPDATE YOUR PORTFOLIO:
   Just change the values below and refresh your site.
   No need to touch index.html, style.css, or script.js!
   
   ============================================ */

const CONFIG = {

  // ──────────────────────────────────
  //  PERSONAL INFO
  // ──────────────────────────────────
  name: "Raghav Bhargava",
  initials: "R.B",
  title: "4th Year B.Tech CSE (AI/DS) · Class of 2027",
  email: "raghavbhargava684@gmail.com",
  phone: "+91 7014 7017 35",
  location: "Gurugram, Haryana",
  openToWork: true,
  profileImage: "assets/profile.jpg",
  cvFile: "RaghavBhargava-CV-TECH.pdf",

  // Typed roles that cycle in the hero section
  typedRoles: [
    "AI/ML Engineer",
    "Deep Learning Enthusiast",
    "Computer Vision Explorer",
    "Data Science Developer",
    "NLP & GenAI Practitioner",
    "Software Developer",
    "Machine Learning Researcher",
    "Seeking Winter Internship '27"
  ],

  // ──────────────────────────────────
  //  ABOUT — Terminal text
  // ──────────────────────────────────
  about: {
    bio: [
      "I'm a 4th year B.Tech Computer Science student specializing in Artificial Intelligence & Data Science, passionate about building intelligent systems that solve real-world problems.",
      "From building multi-agent research assistants to autonomous navigation systems and geospatial analytics pipelines, I thrive at the intersection of machine learning, computer vision, and software development.",
      "Currently seeking a winter internship (Jan–July 2027) in AI/ML, Data Science, or Software Development roles."
    ],
    interests: [
      "Deep Learning", "Computer Vision", "NLP", "Generative AI",
      "Multi-Agent Systems", "RAG", "Big Data Analytics", "Full-Stack Development"
    ]
  },

  // ──────────────────────────────────
  //  EDUCATION
  // ──────────────────────────────────
  education: [
    {
      year: "2023 — 2027",
      degree: "B.Tech, CSE (AI & Data Science)",
      detail: "CGPA: 7.25",
      extra: "Specialization in Artificial Intelligence & Data Science"
    },
    {
      year: "12TH — SENIOR SECONDARY",
      degree: "Science Stream",
      detail: "CBSE / Rajasthan — 82.8%"
    },
    {
      year: "10TH — SECONDARY",
      degree: "Secondary Education",
      detail: "CBSE / Rajasthan — 87.2%"
    }
  ],

  // ──────────────────────────────────
  //  SKILLS
  //  ── Set "level" as a percentage
  //  ── Set "color" to: "amber", "green", or "blue"
  // ──────────────────────────────────
  skills: {
    languages: [
      { name: "Python",      level: 92, color: "amber" },
      { name: "Java",        level: 82, color: "green" },
      { name: "C++",         level: 78, color: "green" },
      { name: "C",           level: 72, color: "green" },
      { name: "SQL",         level: 80, color: "blue"  },
      { name: "R",           level: 60, color: "amber" }
    ],
    frameworks: [
      { name: "TensorFlow",               level: 82, color: "amber" },
      { name: "PyTorch",                  level: 85, color: "green" },
      { name: "Scikit-learn",             level: 84, color: "blue"  },
      { name: "OpenCV",                   level: 82, color: "blue"  },
      { name: "Hugging Face Transformers",level: 86, color: "amber" },
      { name: "Pandas",                   level: 88, color: "green" },
      { name: "NumPy",                    level: 88, color: "blue"  },
      { name: "spaCy",                    level: 72, color: "amber" },
      { name: "Google ADK",               level: 70, color: "green" },
      { name: "CrewAI",                   level: 72, color: "blue"  },
      { name: "Pydantic",                 level: 74, color: "amber" },
      { name: "FastAPI",                  level: 76, color: "green" }
    ],
    databases: [
      { name: "MySQL",            level: 80, color: "blue"  },
      { name: "MongoDB",          level: 74, color: "green" },
      { name: "SQLite",           level: 76, color: "amber" },
      { name: "Linux",            level: 78, color: "amber" },
      { name: "Git",              level: 82, color: "green" },
      { name: "Docker",           level: 62, color: "blue"  },
      { name: "Raspberry Pi",     level: 72, color: "amber" },
      { name: "Microsoft Excel",  level: 80, color: "green" },
      { name: "MCP",              level: 70, color: "blue"  },
      { name: "A2A Protocol",     level: 68, color: "amber" }
    ],
    concepts: [
      "Machine Learning", "Deep Learning", "Generative AI", "NLP",
      "Computer Vision", "Multimodal AI", "Feature Engineering",
      "Model Evaluation", "RAG", "Big Data Analytics",
      "Data Structures & Algorithms", "OOP", "Operating Systems",
      "Software Engineering", "Computer Org & Arch", "DBMS"
    ]
  },

  // ──────────────────────────────────
  //  PROJECTS
  //  ── Add/remove/edit projects here
  // ──────────────────────────────────
  projects: [
    {
      name: "Athena: Local-First Multi-Agent Research Assistant",
      bullets: [
        "Developed a multi-agent research assistant for automated research, analysis, and report generation.",
        "Implemented agent orchestration, persistent state management, and evidence validation."
      ],
      tech: ["Python", "Google ADK", "CrewAI", "A2A", "MCP", "SQLite", "RAG", "Pydantic"]
    },
    {
      name: "Autonomous CarBot: AI-Assisted Embedded Navigation System",
      bullets: [
        "Built an autonomous robotic vehicle for lane detection, obstacle avoidance, and real-time navigation.",
        "Implemented computer vision, sensor fusion, and embedded AI on Raspberry Pi for intelligent decision-making."
      ],
      tech: ["Python", "OpenCV", "NumPy", "Raspberry Pi 5", "CNNs", "GPIO", "Ultrasonic Sensors", "IMU"]
    },
    {
      name: "Blinkit Dark Store Placement Optimizer (Gurgaon)",
      bullets: [
        "Addressed the NP-hard facility location problem of optimally placing dark stores for 10-minute grocery delivery across Gurgaon without access to proprietary order data.",
        "Built a 6-layer geospatial pipeline using weighted K-Means and a 5-factor demand scoring model, achieving ~94% match score against 15 real Blinkit store locations with real road-network routing via OSRM."
      ],
      tech: ["Python", "Streamlit", "scikit-learn", "Folium", "OSRM", "Plotly", "SciPy", "Pandas"]
    },
    {
      name: "Urban Mobility Analysis Using Big Data",
      bullets: [
        "Built a scalable transportation analytics pipeline for large-scale public transit and ride-sharing data.",
        "Leveraged machine learning to analyze demand patterns, pricing trends, and service performance."
      ],
      tech: ["Python", "Apache Spark", "PySpark", "MongoDB", "Pandas", "NumPy", "Scikit-learn", "GTFS"]
    }
  ],

  // ──────────────────────────────────
  //  LEETCODE
  // ──────────────────────────────────
  leetcode: {
    username: "raghavvbhargava",
    profileUrl: "https://leetcode.com/u/raghavvbhargava/"
  },

  // ──────────────────────────────────
  //  INTERNSHIPS
  //  ── Add more objects to add more
  // ──────────────────────────────────
  internships: [
    {
      role: "Research Intern",
      org: "BML Munjal University",
      period: "June 2025 — August 2025",
      bullets: [
        "Developed biomedical NLP pipelines for medical entity recognition and clinical text summarization.",
        "Fine-tuned and evaluated BioBERT, FLAN-T5, BART, and BioGPT on healthcare datasets.",
        "Built end-to-end ML workflows using Python, PyTorch, and Hugging Face Transformers."
      ],
      tech: ["BioBERT", "FLAN-T5", "BART", "BioGPT", "PyTorch", "Hugging Face", "NLP", "NER"]
    }
  ],

  // ──────────────────────────────────
  //  ACHIEVEMENTS
  //  ── emoji = icon shown on card
  // ──────────────────────────────────
  achievements: [
    {
      emoji: "🥊",
      title: "OPERATIONS HEAD",
      desc: "Wellness & Fight Club — Organized club events and boxing sessions."
    },
    {
      emoji: "🤝",
      title: "SPONSORSHIP TEAM",
      desc: "Propel Pitchfest — Assisted fundraising and sponsor management."
    },
    {
      emoji: "📊",
      title: "BRITISH AIRWAYS JOB SIM",
      desc: "Data Science Job Simulation — Forage, 2026."
    },
    {
      emoji: "💻",
      title: "HPE JOB SIMULATION",
      desc: "Software Engineering Job Simulation — Forage, 2026."
    },
    {
      emoji: "📈",
      title: "TATA JOB SIMULATION",
      desc: "GenAI Powered Data Analytics Job Simulation — Forage, 2026."
    },
    {
      emoji: "📜",
      title: "COURSERA CERTIFIED",
      desc: "Multiple certifications in Artificial Intelligence and Design Thinking."
    }
  ],

  // ──────────────────────────────────
  //  SOCIAL LINKS
  //  ── Add/remove socials here
  //  ── icon = SVG path data (d="...")
  // ──────────────────────────────────
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/raghavvbhargava",
      icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/raghavvbhargava/",
      icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/raghavvbhargava/",
      icon: "M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"
    },
    {
      name: "Email",
      url: "mailto:raghavbhargava684@gmail.com",
      icon: "M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67zM22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"
    },
    {
      name: "Phone",
      url: "tel:+917014701735",
      icon: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
    }
  ],

  // ──────────────────────────────────
  //  BOOT SCREEN LINES
  // ──────────────────────────────────
  bootLines: [
    { text: "RAGHAV-OS v2.7 [Build 2023.07]", type: "normal" },
    { text: "Copyright (c) 2023-2027 Raghav Bhargava", type: "normal" },
    { text: "&nbsp;", type: "normal" },
    { text: 'Checking memory.......... <span class="ok">OK</span>', type: "normal" },
    { text: 'Loading AI/DS modules.... <span class="ok">OK</span>', type: "normal" },
    { text: 'Initializing Python....... <span class="ok">OK</span>', type: "normal" },
    { text: 'Mounting project drives... <span class="ok">OK</span>', type: "normal" },
    { text: 'Connecting to LeetCode.... <span class="ok">OK</span>', type: "normal" },
    { text: 'Loading portfolio......... <span class="ok">OK</span>', type: "normal" },
    { text: "&nbsp;", type: "normal" },
    { text: "System ready. Welcome, Raghav.", type: "final" }
  ]
};
