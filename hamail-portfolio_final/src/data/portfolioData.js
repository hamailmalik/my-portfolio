// =========================================================
// Central content file — edit this to update the portfolio
// =========================================================

export const profile = {
  name: "Hamail Shaukat",
  title: "IT Student · Aspiring Full Stack Developer",
  tagline:
    "Building secure, full-stack web applications and exploring how AI/ML can solve real problems — one commit at a time.",
  location: "Lahore, Pakistan",
  email: "hamailmalik59@gmail.com",
  phone: "0309 6851717",
  linkedin:
    "https://www.linkedin.com/in/hamail-shaukat-451200332?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  github: "https://github.com/hamailmalik",
  resumeFile: "/Hamail_Shaukat_Resume.pdf",
};

export const about = {
  paragraphs: [
    "I'm a Software Engineering student at Lahore Garrison University with a hands-on interest in full-stack web development, applied machine learning, and cybersecurity. I like taking an idea from a blank file to something that actually runs — and I like understanding how it can break, too.",
    "Most of my recent work sits at the intersection of three things: building practical web applications (React, Node, MySQL/MongoDB), studying how systems get attacked and defended (Google Cybersecurity Professional Certificate), and experimenting with machine learning on real datasets. I've also spent time on the marketing and design side of digital products, which keeps me grounded in how technical work actually reaches users.",
    "Right now I'm completing an AI/ML Engineering internship at DevelopersHub Corporation, working through guided projects under a team lead. My goal is an entry-level Software Engineering or Full Stack Development role where I can keep building production-quality software while going deeper into security-aware development practices.",
  ],
  goals: [
    "Land an entry-level Software/Full Stack Engineering role",
    "Go deeper into applied machine learning and data-driven products",
    "Strengthen secure coding and network-security fundamentals",
    "Contribute to real-world, production-grade codebases",
  ],
};

export const skills = [
  { name: "C++", level: 88, category: "Languages" },
  { name: "Python", level: 90, category: "Languages" },
  { name: "HTML", level: 95, category: "Web" },
  { name: "CSS", level: 90, category: "Web" },
  { name: "JavaScript", level: 85, category: "Web" },
  { name: "React", level: 80, category: "Web" },
  { name: "Node.js", level: 75, category: "Backend" },
  { name: "Express.js", level: 72, category: "Backend" },
  { name: "MongoDB", level: 70, category: "Database" },
  { name: "MySQL", level: 78, category: "Database" },
  { name: "Git & GitHub", level: 85, category: "Tools" },
  { name: "Data Structures & Algorithms", level: 80, category: "Fundamentals" },
];

export const projects = [
  {
    id: "travel-with-me",
    title: "Travel With Me",
    subtitle: "Desktop travel-planning app",
    tech: ["Python", "Tkinter", "SQLite"],
    description:
      "A desktop application built with Python and Tkinter that helps users plan trips — browsing destinations, organizing itineraries, and storing trip details locally in a lightweight database.",
    github: "https://github.com/hamailmalik",
    demo: null,
  },
  {
    id: "visual-blogging-platform",
    title: "Visual Content Blogging Platform",
    subtitle: "Image-first publishing platform",
    tech: ["React", "Node.js", "MongoDB"],
    description:
      "A blogging platform focused on visual storytelling — authors publish image-driven posts with a clean reading experience, while the backend handles media, posts, and user accounts via a REST API.",
    github: "https://github.com/hamailmalik",
    demo: null,
  },
  {
    id: "techfolio",
    title: "TECHFOLIO",
    subtitle: "Developer portfolio template engine",
    tech: ["React", "CSS", "JavaScript"],
    description:
      "A configurable portfolio template for developers — structured sections, reusable components, and a content layer that lets anyone restyle and relaunch the same codebase as their own portfolio.",
    github: "https://github.com/hamailmalik",
    demo: null,
  },
  {
    id: "travel-booking-system",
    title: "Travel Booking System",
    subtitle: "Full-stack booking workflow",
    tech: ["React", "Express.js", "MySQL"],
    description:
      "An end-to-end booking system covering search, seat/slot selection, and reservation confirmation, with a relational schema for trips, customers, and bookings.",
    github: "https://github.com/hamailmalik",
    demo: null,
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    subtitle: "Patient & appointment records",
    tech: ["C++", "MySQL"],
    description:
      "A management system for handling patient records, doctor schedules, and appointments, built around core OOP principles and a normalized relational database design.",
    github: "https://github.com/hamailmalik",
    demo: null,
  },
  {
    id: "student-depression-predictor",
    title: "Student Mental-Health Risk Predictor",
    subtitle: "Applied ML on student wellbeing data",
    tech: ["Python", "scikit-learn", "Gradio", "Pandas"],
    description:
      "An applied machine-learning project comparing five classifiers (Logistic Regression, Decision Tree, Random Forest, KNN, SVM) on a student depression-risk dataset, with feature-importance analysis, ROC/AUC evaluation, and an interactive Gradio interface for predictions.",
    github: "https://github.com/hamailmalik",
    demo: null,
  },
];

export const experience = [
  {
    id: "dhc-internship",
    role: "AI/ML Engineering Intern",
    org: "DevelopersHub Corporation",
    period: "6-Week Remote Internship · 2026",
    type: "Internship",
    points: [
      "Selected for a remote, team-lead-mentored AI/ML Engineering internship track (DHC-ID: DHC-7805).",
      "Worked through guided machine-learning projects with structured mentorship and collaborative tooling.",
      "Practiced applying ML concepts to real datasets in a fast, project-based remote-work environment.",
    ],
    skillsLearned: ["Applied Machine Learning", "Remote Collaboration", "Mentored Project Work"],
  },
  {
    id: "devsinc",
    role: "Junior Web Developer",
    org: "Devsinc Technologies",
    period: "03/2024 – Present · Lahore, Pakistan",
    type: "Work Experience",
    points: [
      "Contributed to front-end and full-stack web development tasks using HTML, CSS, JavaScript, and React.",
      "Worked within a professional engineering team, following structured workflows and version control practices.",
      "Gained exposure to real-world software development cycles beyond academic coursework.",
    ],
    skillsLearned: ["React", "Team-based Development", "Git Workflows"],
  },
  {
    id: "technova",
    role: "IT Support Assistant",
    org: "TechNova Technologies",
    period: "07/2025 – Present · Lahore, Pakistan",
    type: "Work Experience",
    points: [
      "Provided technical support and troubleshooting for internal systems and users.",
      "Strengthened practical understanding of networking fundamentals and IT infrastructure.",
      "Built strong task-prioritization and communication habits in a support-driven role.",
    ],
    skillsLearned: ["Troubleshooting", "Networking Fundamentals", "IT Support"],
  },
];

export const certifications = [
  {
    id: "google-cybersecurity",
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Coursera (Google Career Certificates)",
    date: "Aug 21, 2025",
    detail:
      "9-course professional certificate covering security risk management, network security, Linux & SQL, SIEM/IDS tools, Python automation, and incident detection & response.",
    verifyUrl: "https://coursera.org/verify/professional-cert/RLN8PX22UDRU",
    badge: "Coursera",
    imageKey: "coursera_RLN8PX22UDRU",
    featured: true,
  },
  {
    id: "play-it-safe",
    title: "Play It Safe: Manage Security Risks",
    issuer: "Coursera (Google)",
    date: "2025",
    detail: "Security risk management fundamentals — part of the Google Cybersecurity Certificate.",
    verifyUrl: "https://coursera.org/share/ea64a71d1f9cce88f7c9f0ad244d1f27",
    badge: "Coursera",
    imageKey: "playitsafe",
  },
  {
    id: "connect-and-protect",
    title: "Connect and Protect: Networks and Network Security",
    issuer: "Coursera (Google)",
    date: "Jul 29, 2025",
    detail: "Network fundamentals and network security — part of the Google Cybersecurity Certificate.",
    verifyUrl: "https://coursera.org/verify/DZZGG1FVHIPN",
    badge: "Coursera",
    imageKey: "coursera_DZZGG1FVHIPN",
  },
  {
    id: "tools-of-the-trade",
    title: "Tools of the Trade: Linux and SQL",
    issuer: "Coursera (Google)",
    date: "Aug 5, 2025",
    detail: "Hands-on Linux command line and SQL — part of the Google Cybersecurity Certificate.",
    verifyUrl: "https://coursera.org/verify/2TRHTSZAWJY9",
    badge: "Coursera",
    imageKey: "coursera_2TRHTSZAWJY9",
  },
  {
    id: "assets-threats-vulnerabilities",
    title: "Assets, Threats, and Vulnerabilities",
    issuer: "Coursera (Google)",
    date: "Aug 10, 2025",
    detail: "Identifying assets, threats, and vulnerabilities — part of the Google Cybersecurity Certificate.",
    verifyUrl: "https://coursera.org/verify/QH6XWMMSZIHJ",
    badge: "Coursera",
    imageKey: "coursera_QH6XWMMSZIHJ",
  },
  {
    id: "sound-the-alarm",
    title: "Sound the Alarm: Detection and Response",
    issuer: "Coursera (Google)",
    date: "Aug 12, 2025",
    detail: "Incident detection and response fundamentals — part of the Google Cybersecurity Certificate.",
    verifyUrl: "https://coursera.org/verify/FQ2SE1KMCVJP",
    badge: "Coursera",
    imageKey: "coursera_FQ2SE1KMCVJP",
  },
  {
    id: "automate-cybersecurity-python",
    title: "Automate Cybersecurity Tasks with Python",
    issuer: "Coursera (Google)",
    date: "Aug 17, 2025",
    detail: "Python scripting for cybersecurity automation — part of the Google Cybersecurity Certificate.",
    verifyUrl: "https://coursera.org/verify/J9XD0X118OZ4",
    badge: "Coursera",
    imageKey: "coursera_J9XD0X118OZ4",
  },
  {
    id: "put-it-to-work",
    title: "Put It to Work: Prepare for Cybersecurity Jobs",
    issuer: "Coursera (Google)",
    date: "Aug 21, 2025",
    detail: "Career-readiness for entry-level cybersecurity roles — part of the Google Cybersecurity Certificate.",
    verifyUrl: "https://coursera.org/verify/1F5OVMBG5POP",
    badge: "Coursera",
    imageKey: "coursera_1F5OVMBG5POP",
  },
  {
    id: "accelerate-job-search-ai",
    title: "Accelerate Your Job Search with AI",
    issuer: "Coursera (Google)",
    date: "Aug 21, 2025",
    detail: "Using AI tools to speed up and strengthen the job search process.",
    verifyUrl: "https://coursera.org/verify/TDP039CKZ1KY",
    badge: "Coursera",
    imageKey: "coursera_TDP039CKZ1KY",
  },
  {
    id: "ai-essentials",
    title: "AI Essentials",
    issuer: "Coursera",
    date: "2025",
    detail:
      "Foundational concepts of artificial intelligence and machine learning, including practical AI tool usage.",
    verifyUrl: "https://coursera.org/share/581cf51062dec7285da61e04a338b8a3",
    badge: "Coursera",
    imageKey: "ai",
  },
  {
    id: "shopify-dropshipping",
    title: "Shopify Dropshipping",
    issuer: "Sk Genius Institute of Skills Development",
    date: "Sep 9, 2024",
    detail:
      "Practical training in setting up and managing a Shopify dropshipping store, from product sourcing to storefront management.",
    verifyUrl: null,
    badge: "Sk Genius",
    imageKey: "shopify-dropshipping",
  },
  {
    id: "graphic-designing",
    title: "Graphic Designing",
    issuer: "Sk Genius Institute of Skills Development",
    date: "Sep 9, 2024",
    detail:
      "Hands-on design training using Canva, covering visual composition and high-level graphic design output.",
    verifyUrl: null,
    badge: "Sk Genius",
    imageKey: "graphic-designing",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    issuer: "Sk Genius Institute of Skills Development",
    date: "Sep 9, 2024",
    detail:
      "Core digital marketing principles including campaign strategy, audience targeting, and content promotion.",
    verifyUrl: null,
    badge: "Sk Genius",
    imageKey: "digital-marketing",
  },
];

export const education = {
  degree: "BS Software Engineering",
  university: "Lahore Garrison University",
  period: "2026 – Present · 7th Semester",
  cgpa: "3.57 / 4.00",
  courses: [
    "Web Development",
    "Computer Networking",
    "Cybersecurity",
    "Database Management",
  ],
  achievements: [
    "Academic Excellence Recognition",
    "Project Leadership Achievement",
    "Outstanding Problem-Solving Skill Award",
  ],
};

export const research = [
  {
    title: "AI & Data Analysis in Aviation Safety",
    description:
      "Researched the role of artificial intelligence in weather prediction and aviation safety — exploring machine-learning models, data patterns, and how AI improves flight scheduling and risk reduction.",
  },
  {
    title: "Cybersecurity & Network Threat Analysis",
    description:
      "Studied real-world cyberattack case studies and defense strategies to prevent network intrusions, producing detailed reports on secure network architecture and data-protection best practices.",
  },
];
