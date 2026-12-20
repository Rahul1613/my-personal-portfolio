// lib/resumeData.js — Single source of truth for all resume content
// Update this file to change content across all persona zones

export const CONTACT = {
  name: 'Rahul Hiratsingh Sisode',
  email: 'sisoderahul643@gmail.com',
  phone: '+91-9730213645',
  location: 'Ratnagiri, Maharashtra',
  linkedin: 'https://linkedin.com/in/rahul-sisode',
  github: 'https://github.com/Rahul1613',
  portfolio: 'https://portfolioofmyq.netlify.app',
  victarc: 'https://victarc.in',
  hyrinx: 'https://hyrinx.in',
};

export const ACHIEVEMENTS = [
  {
    title: 'Top 8 of 55 Teams — Codebits Hackathon 2026',
    detail:
      'Built the Bilingual Flood Monitoring System, combining hardware and software to send flood alerts and guide people to a safe place.',
  },
  {
    title: 'Certified Ethical Hacker (CEH) — ICE Institute',
    detail:
      'Application security, vulnerability assessment, SAST/DAST, secrets detection, and authorized offensive testing workflows.',
  },
  {
    title: 'Daily Kali Linux Operator',
    detail:
      'Independently troubleshoots boot, display, driver, and system-level Linux issues; targeting SIEM, Incident Response & MITRE ATT&CK.',
  },
];

export const EDUCATION = [
  {
    degree: 'MBA (Open & Distance Learning)',
    institute: 'Symbiosis Centre for Distance Learning (SSODL)',
    period: '2026 – Present',
    result: 'In Progress',
    icon: '💼',
  },
  {
    degree: 'B.E. — Artificial Intelligence & Machine Learning',
    institute: 'Gharda Institute of Technology, Mumbai University',
    period: '2023 – 2026',
    result: 'CGPA: 7.03',
    icon: '🎓',
  },
  {
    degree: 'Diploma — Computer Science Engineering',
    institute: 'Rajendra Mane Polytechnic College, Ratnagiri',
    period: '2020 – 2023',
    result: '72.57%',
    icon: '📜',
  },
];

export const CERTIFICATIONS = [
  { name: 'Certified Ethical Hacker (CEH)', issuer: 'ICE Institute', tags: ['security'] },
  { name: 'AWS Cloud Foundations', issuer: 'Amazon Web Services', tags: ['dev', 'security'] },
  { name: 'Ethical Hacking 101', issuer: 'Simplilearn', tags: ['security'] },
  { name: 'Node.js & MongoDB Bootcamp', issuer: 'DevTown / DSC', tags: ['dev'] },
  { name: 'Generative AI', issuer: 'Outskill', tags: ['dev', 'marketing'] },
  { name: 'AI Primer & Data Science', issuer: 'Infosys Springboard', tags: ['dev', 'marketing', 'security'] },
  { name: 'UI/UX Design', issuer: 'CODEC Technologies', tags: ['dev', 'marketing'] },
  { name: 'Digital Marketing', issuer: 'Google', tags: ['marketing'] },
  { name: 'Python Workshop', issuer: 'IIT Bombay', tags: ['dev'] },
  { name: 'OPSWAT Academy Portal', issuer: 'OPSWAT', tags: ['security'] },
  { name: 'Machine Learning', issuer: 'Great Learning Academy', tags: ['dev', 'security'] },
  { name: 'Data Analytics', issuer: 'Great Learning Academy', tags: ['dev', 'marketing'] },
  { name: 'Business Analytics', issuer: 'Great Learning Academy', tags: ['marketing'] },
  { name: 'Python for ML', issuer: 'Great Learning Academy', tags: ['dev'] },
  { name: 'NLP Fundamentals', issuer: 'Great Learning Academy', tags: ['dev', 'security'] },
  { name: 'Deep Learning', issuer: 'Great Learning Academy', tags: ['dev'] },
  { name: 'Computer Vision', issuer: 'Great Learning Academy', tags: ['dev'] },
];

export const PROJECTS = [
  {
    id: 'agentforge',
    filename: 'agentforge.py',
    name: 'AgentForge',
    tagline: 'Minimal Python AI Agent Framework',
    description:
      'MIT-licensed, zero-bloat Python AI agent framework with direct HTTP providers (OpenAI, Anthropic, Ollama), sandboxed tools, SQLite FTS5 memory, DAG planning, Pydantic validation, and multi-agent handoffs.',
    tech: ['Python', 'AI Agents', 'SQLite FTS5', 'Pydantic', 'HTTPX', 'DAG'],
    year: '2026',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/agentforge',
    live: 'https://rahul1613.github.io/agentforge/',
    tags: ['dev', 'security'],
    securityTag: { severity: 'HIGH', category: 'SANDBOXED AGENTS' },
  },
  {
    id: 'safeguard',
    filename: 'safeguard.kt',
    name: 'SafeGuard — Women Safety System',
    tagline: 'Offline-First Personal Safety Device Tool & Android App',
    description:
      'Production-ready women & personal safety tool built in Kotlin & Jetpack Compose. Features rapid volume-key Level 1/2 SOS, duress PIN, offline dual-SIM SMS SOS, live GPS web tracking (Leaflet + Firebase), fall/crash detection, fake incoming call, Safe Walk timer, cab/auto plate OCR (ML Kit), AES-256-GCM encrypted audio/video evidence capture & EN/HI/MR localization.',
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Room', 'CameraX', 'ML Kit'],
    year: '2026',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/safe-guard',
    live: null,
    tags: ['dev', 'security', 'marketing'],
    securityTag: { severity: 'HIGH', category: 'PERSONAL SAFETY & CRYPTO' },
  },
  {
    id: 'webguard',
    filename: 'webguard.ts',
    name: 'WebGuard — Vulnerability Scanner',
    tagline: 'Security Scanner Chrome Extension (Manifest V3)',
    description:
      'Comprehensive security auditing and vulnerability scanner for authorized bug bounty testing, recon, SAST, DAST, OWASP Top 10 checks, secrets detection, CVSS risk scoring & reporting. Built using Semgrep, Gitleaks, Trivy, Checkov, TypeScript, Node.js, and Jest.',
    tech: ['TypeScript', 'JavaScript', 'Node.js', 'Manifest V3', 'Semgrep', 'Jest'],
    year: '2026',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/WebGuard-Website-Security-Vulnerability-Scanner',
    live: null,
    tags: ['security', 'dev'],
    securityTag: { severity: 'HIGH', category: 'SAST / DAST / OWASP' },
  },
  {
    id: 'phishing',
    filename: 'phishing_engine.py',
    name: 'AI Phishing Detection Engine',
    tagline: 'Enterprise ML + NLP Threat Intelligence Framework',
    description:
      'Industry-level phishing security framework merging Random Forest ML classification on URL lexical features (subdomain depth, TLD patterns, character entropy), email header validation, and threat intelligence telemetry with a real-time React.js analyst dashboard.',
    tech: ['Python', 'scikit-learn', 'NLP', 'React.js', 'REST API'],
    year: '2024',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/AI-POWERED-PHISHING-DETECTION-ENGINE-ENTERPRISE-ACTIVE',
    live: 'https://phishing-detection-ai-powered.netlify.app',
    tags: ['dev', 'security'],
    securityTag: { severity: 'HIGH', category: 'THREAT DETECTION' },
  },
  {
    id: 'crackstation',
    filename: 'crackstation.py',
    name: 'CrackStation GUI',
    tagline: 'Unified Authorized Offensive Security Desktop Suite',
    description:
      'Single Kali Linux desktop app (PySide6) wrapping Hashcat, John the Ripper, Hydra, and Aircrack-ng behind one GUI with live output streaming, wordlist management, and mandatory authorization confirmation prompts.',
    tech: ['Python', 'PySide6', 'Hashcat', 'John', 'Hydra', 'Aircrack-ng'],
    year: '2026',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/crackstation',
    live: null,
    tags: ['security', 'dev'],
    securityTag: { severity: 'MEDIUM', category: 'OFFENSIVE TOOLING' },
  },
  {
    id: 'vidyutnav',
    filename: 'vidyutnav.jsx',
    name: 'VidyutNav',
    tagline: 'School Bus GPS Tracking & Transit Intelligence',
    description:
      'Real-time school transit intelligence & student safety platform featuring live hardware GPS tracking (OpenStreetMap Leaflet + Capacitor Android), ordered offline GPS queue sync, boarding attendance, SOS dispatch, Parent/Driver/Admin role views, Supabase RLS & EN/HI/MR translations.',
    tech: ['JavaScript', 'React', 'Capacitor', 'Leaflet', 'Supabase'],
    year: '2026',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/VidyutNav',
    live: null,
    tags: ['dev', 'marketing'],
    securityTag: null,
  },
  {
    id: 'gitamind',
    filename: 'gitamind.py',
    name: 'GitaMind',
    tagline: 'AI-Powered Bhagavad Gita Knowledge Platform',
    description:
      'Full-stack AI application built around Bhagavad Gita teachings with a FastAPI backend, semantic embeddings, Gemini API integration, SQLite persistence, and a React + Vite web frontend deployed on Render & Vercel.',
    tech: ['Python', 'FastAPI', 'React', 'Vite', 'Embeddings', 'Gemini API'],
    year: '2026',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/GitaMind',
    live: null,
    tags: ['dev', 'marketing'],
    securityTag: null,
  },
  {
    id: 'om-construction',
    filename: 'om_construction.jsx',
    name: 'Om Construction',
    tagline: 'Corporate Website — EPC Infrastructure Contractor',
    description:
      'Client website for a 26-year-old EPC infrastructure contractor featuring a categorized project gallery (32+ projects across 9 categories), enquiry form, and downloadable company profile.',
    tech: ['Next.js', 'Responsive Design', 'Tailwind CSS'],
    year: '2026',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613',
    live: null,
    tags: ['dev', 'marketing'],
    securityTag: null,
  },
  {
    id: 'scalnex',
    filename: 'scalnex.py',
    name: 'Scalnex',
    tagline: 'Business Growth & Job SaaS Platform',
    description:
      'Full-stack SaaS with role-based dashboards, JWT-secured REST APIs, and RBAC scoping what each role can read or write across business listings, lead generation & job discovery.',
    tech: ['React.js', 'Django', 'MongoDB', 'PostgreSQL', 'JWT', 'RBAC'],
    year: '2026',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/Scalnex',
    live: 'https://scalnex-businessgrowthplatform.netlify.app',
    tags: ['dev', 'marketing'],
    securityTag: null,
  },
  {
    id: 'securepass',
    filename: 'securepass_ai.py',
    name: 'SecurePass AI',
    tagline: 'Client-Side Password Security Analyzer',
    description:
      'Password-strength analyzer that scores entropy client-side and suggests hardened alternatives — passwords are never transmitted or stored server-side.',
    tech: ['Python', 'Cryptography', 'React.js'],
    year: '2024',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/SecurePass-AI-',
    live: 'https://securepass-ai.netlify.app',
    tags: ['dev', 'security'],
    securityTag: { severity: 'MEDIUM', category: 'CREDENTIAL SECURITY' },
  },
  {
    id: 'victarc',
    filename: 'victarc.tsx',
    name: 'VICTARC',
    tagline: 'Gamified Fitness & RPG Subscription Platform',
    description:
      'Solo-built live gamified fitness platform with RPG-style ranks, real-time leaderboards, and a UPI-based two-tier subscription with manual admin approval.',
    tech: ['Next.js 14', 'TypeScript', 'Supabase'],
    year: '2026',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613',
    live: 'https://victarc.in',
    tags: ['dev', 'marketing'],
    securityTag: null,
  },
  {
    id: 'hyrinx',
    filename: 'hyrinx.tsx',
    name: 'HYRINX Explore',
    tagline: 'AI Tourism Assistant & Advertising Platform',
    description:
      'Self-shipped AI tourism assistant using the Gemini API alongside local business advertising, campaign management tools, and lead generation workflows.',
    tech: ['React', 'Node.js', 'Gemini API', 'MongoDB'],
    year: '2025',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613',
    live: 'https://hyrinx.in',
    tags: ['dev', 'marketing'],
    securityTag: null,
  },
  {
    id: 'assessment',
    filename: 'assessment_platform.py',
    name: 'Aptitude Assessment Platform',
    tagline: 'Multi-subject Quiz System with Chatbot',
    description:
      'Multi-subject quiz system (Python, Java, C) with CSV bulk upload, automated Excel reports, slot booking, chatbot support, and admin CRUD.',
    tech: ['Django', 'SQLite', 'Admin Panel', 'Chatbot'],
    year: '2024',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613/quizprojectapp',
    live: 'https://quizprojectapp.onrender.com',
    tags: ['dev'],
    securityTag: null,
  },
  {
    id: 'voice',
    filename: 'voice_assistant.py',
    name: 'AI Voice Assistant',
    tagline: 'Desktop Automation via Speech Recognition',
    description:
      'Voice-controlled desktop agent with speech recognition, TTS output, web navigation, and OS automation for hands-free productivity.',
    tech: ['Python', 'Speech Recognition', 'NLP', 'TTS'],
    year: '2023',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613',
    live: null,
    tags: ['dev'],
    securityTag: null,
  },
  {
    id: 'stego',
    filename: 'steganography.java',
    name: 'Image Steganography Tool',
    tagline: 'LSB-based Data Concealment',
    description:
      'LSB-based data hiding in images demonstrating covert information concealment and retrieval with zero visual degradation of carrier images.',
    tech: ['Java', 'Image Processing', 'LSB Encoding'],
    year: '2023',
    status: 'LIVE',
    github: 'https://github.com/Rahul1613',
    live: null,
    tags: ['security', 'dev'],
    securityTag: { severity: 'MEDIUM', category: 'COVERT CHANNEL' },
  },
];

export const EXPERIENCE = [
  {
    hash: 'e9b42c0',
    role: 'Cybersecurity Intern',
    company: 'PHD Web World',
    period: 'Jun 2026 – Dec 2026',
    bullets: [
      'Worked on WebGuard, a website security & vulnerability scanner: auditing, vulnerability assessment, SAST, secrets detection, risk scoring & reporting',
      'Applied Semgrep (SAST), Gitleaks (secrets), Trivy (vulns) and Checkov (IaC security) across JS, TS and Node.js codebases',
      'Used Jest for automated testing and security-focused engineering workflows',
    ],
    tags: ['dev', 'security'],
    icon: '🛡️',
    type: 'security',
  },
  {
    hash: 'f5c8d3e',
    role: 'UI/UX Design Intern',
    company: 'CODEC Technologies',
    period: 'Dec 2024 – Jan 2025',
    bullets: [
      'Designed wireframes and UI prototypes using user-centered design principles',
      'Informed usability decisions across live shipped products VICTARC and HYRINX',
    ],
    tags: ['marketing', 'dev'],
    icon: '🖌️',
    type: 'design',
  },
  {
    hash: 'a3f91bc',
    role: 'Python Developer Intern',
    company: 'PHP Web World',
    period: 'Dec 2023 – Jan 2024',
    bullets: [
      'Rebuilt Library Management System in Python; cut manual catalog errors by ~40%',
      'Automated overdue tracking; reduced staff processing time by 30%',
      'Refactored 3 legacy modules into a clean, maintainable architecture',
    ],
    tags: ['dev'],
    icon: '💻',
    type: 'technical',
  },
  {
    hash: '7d2e4a1',
    role: 'Web Design Intern',
    company: 'Gadre Infotech Pvt. Ltd.',
    period: 'Jun 2022 – Jul 2022',
    bullets: [
      'Delivered 5+ responsive HTML5/CSS3 pages with 100% cross-browser compatibility',
      'Reduced average page load time by ~20% through optimized asset structure',
    ],
    tags: ['dev', 'marketing'],
    icon: '🎨',
    type: 'design',
  },
  {
    hash: 'b2a91f7',
    role: 'Campus Ambassador',
    company: 'IIT Bombay Techfest 2024',
    period: '2024',
    bullets: [
      'Led campus outreach and promotion for India\'s largest technical festival',
      'Coordinated student participation and event logistics at Gharda Institute',
    ],
    tags: ['marketing'],
    icon: '📣',
    type: 'marketing',
  },
];

export const SECURITY_LEARNING = [
  'Certified Ethical Hacker (CEH) — ICE Institute',
  'Top 8 / 55 Teams — Codebits Hackathon 2026',
  'WebGuard SAST / DAST / OWASP Top 10',
  'SIEM & Incident Response (Active)',
  'MITRE ATT&CK Framework',
  'TryHackMe — SOC Level 1 (In Progress)',
  'OPSWAT Academy Portal — Completed',
  'Kali Linux · Daily Driver',
];

export const DEV_SKILLS = {
  languages: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'Java', 'Kotlin', 'HTML5/CSS3'],
  frontend: ['React.js', 'Next.js', 'Jetpack Compose', 'Tailwind CSS', 'Three.js', 'Vite'],
  backend: ['Django', 'FastAPI', 'Node.js', 'REST APIs', 'JWT & RBAC', 'Jest'],
  databases: ['MongoDB', 'PostgreSQL', 'SQLite', 'Supabase', 'Firebase'],
  ai_ml: ['scikit-learn', 'NLP', 'AI Agents', 'Gemini API', 'Prompt Engineering', 'Generative AI'],
  tools: ['Git', 'GitHub', 'AWS', 'Vercel', 'Netlify', 'CI/CD', 'Kali Linux'],
};

export const MARKETING_SKILLS = {
  digital_marketing: ['Google Analytics', 'SEO', 'Content Strategy', 'Growth Hacking', 'Brand Positioning'],
  social_content: ['Content Planning', 'Instagram Strategy', 'Community Building', 'Public Speaking'],
  product_growth: ['Go-to-Market Planning', 'Pricing Strategy', 'UI/UX Design', 'User Journey', 'Conversion Optimization'],
  ai_marketing: ['AI Content Tools', 'Prompt Engineering', 'AI-Powered Campaigns', 'Automated Outreach'],
};

export const SECURITY_SKILLS = {
  tools: ['Kali Linux', 'Nmap', 'Wireshark', 'Burp Suite', 'Semgrep', 'Gitleaks', 'Trivy', 'Checkov'],
  appsec: ['OWASP Top 10', 'SAST / DAST', 'Secrets Detection', 'CVSS Risk Assessment', 'Security Reporting'],
  ai_security: ['Phishing/URL Analysis', 'Applied Cryptography', 'JWT & RBAC', 'Sandboxed AI Agents'],
  certifications: ['CEH (ICE Institute)', 'AWS Cloud Foundations', 'Ethical Hacking 101 (Simplilearn)', 'OPSWAT Academy'],
};
