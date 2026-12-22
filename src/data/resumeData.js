export const profile = {
  name: "Katta Prathyusha",
  firstName: "Prathyusha",
  role: "Full Stack Developer",
  tagline:
    "Engineering production web platforms, Razorpay payment pipelines, Aadhaar eKYC workflows, Smart TV ecosystems, and AI-powered services.",
  location: "Bangalore, Karnataka, India",
  phone: "+91 9701492745",
  email: "prathyushakatta810@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/katta-prathyusha-912601258",
    github: "https://github.com/Prathyukatta",
    portfolio: "https://prathyukatta.github.io/Portfolio/",
  },
  summary:
    "Full Stack Developer with production experience building and maintaining web and Smart TV applications using Vue.js, Node.js, Express.js, JavaScript, PostgreSQL, and MySQL. Skilled in Razorpay payment workflows, Surepass Aadhaar eKYC, real-time ISP provider integrations (RailTel), wallet & commission engines, pro-rata subscription billing, cross-platform Smart TV packaging, and Anthropic Claude LLM integration.",
  highlights: [
    { label: "Current Role", value: "Software Engineer I" },
    { label: "Core Stack", value: "Vue.js · Node.js · SQL" },
    { label: "Cloud & DevOps", value: "AWS · Docker · CI/CD" },
    { label: "Integrations", value: "Razorpay · eKYC · Claude AI" },
  ],
};

export const skillCategories = [
  {
    title: "Languages & Databases",
    accent: "blue",
    description: "Relational data modeling, transactional SQL, and application scripting.",
    items: ["JavaScript", "SQL", "Python", "PostgreSQL", "MySQL"],
  },
  {
    title: "Frontend",
    accent: "violet",
    description: "Responsive SPAs, Smart TV launcher interfaces, and component systems.",
    items: [
      "Vue.js",
      "React.js",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Responsive Web Development",
    ],
  },
  {
    title: "Backend & APIs",
    accent: "cyan",
    description: "Scalable Express.js services, REST endpoints, and third-party sync.",
    items: ["Node.js", "Express.js", "REST API Development", "API Integration"],
  },
  {
    title: "Payments & Integrations",
    accent: "indigo",
    description: "Gateway orchestration, identity eKYC, and live telecom provider APIs.",
    items: [
      "Razorpay",
      "Surepass Aadhaar eKYC",
      "RailTel & ISP Provider APIs",
      "WhatsApp Notifications",
    ],
  },
  {
    title: "Billing & Business Logic",
    accent: "sky",
    description: "Financial accuracy across wallets, invoices, commissions, and pro-rata math.",
    items: [
      "Wallet Management",
      "Subscription Billing",
      "Invoice Generation",
      "Pro-rata Calculations",
      "Plan Expiry",
      "Commission Distribution",
    ],
  },
  {
    title: "Smart TV, DevOps & AI",
    accent: "purple",
    description: "Cloud hosting, containerized deployments, CI/CD automation, multi-OS TV builds, and LLM integration.",
    items: [
      "AWS",
      "Docker",
      "CI/CD Pipelines",
      "Linux",
      "Nginx",
      "Git",
      "Postman",
      "Android APK",
      "LG webOS IPK",
      "Samsung Tizen WGT",
      "ADB",
      "Android Studio",
      "Tizen Studio",
      "Anthropic Claude API",
    ],
  },
];

export const experiences = [
  {
    role: "Software Engineer I",
    company: "Infynect Labs Private Limited (HEPI TV)",
    type: "Full Time",
    location: "Bangalore, India",
    period: "Jan 2026 – Present",
    current: true,
    tags: ["Vue.js", "Node.js", "Razorpay", "Aadhaar eKYC", "Smart TV", "Claude API"],
    bullets: [
      "Engineer full-stack features across ISP, IPTV, web launcher, SMS CRM, and DRM applications using Vue.js, Node.js, and Express.js.",
      "Implement Razorpay payment flows (processing, portal redirection, transaction handling) alongside wallet deductions, subscription billing, and consultant commission logic.",
      "Integrate Surepass Aadhaar eKYC and real-time ISP provider APIs including RailTel for live subscriber verification and provisioning.",
      "Build plan-change and plan-expiry calculation engines computing pro-rata unused plan value and adjusted payable amounts.",
      "Develop HEPI TV launcher modules for Live TV and customer ordering with automated WhatsApp order notifications.",
      "Package and deploy Android APK, LG webOS IPK, and Samsung Tizen WGT builds to Smart TVs via ADB; integrate Anthropic Claude with the pre-production service and support Linux/Nginx production servers.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Infynect Labs Private Limited (HEPI TV)",
    type: "Internship",
    location: "Bangalore, India",
    period: "Nov 2025 – Dec 2025",
    current: false,
    tags: ["Vue.js", "JavaScript", "Node.js", "Express.js", "REST APIs"],
    bullets: [
      "Built frontend and backend components using Vue.js, JavaScript, Node.js, and Express.js.",
      "Supported REST API integrations, database operations, and end-to-end application testing.",
      "Converted to a full-time Software Engineer I role in January 2026.",
    ],
  },
];

export const projects = [
  {
    id: "teraband",
    title: "Teraband",
    subtitle: "ISP Management and Billing Platform",
    category: "ISP & FinTech",
    previewType: "billing",
    githubUrl: "https://github.com/Prathyukatta",
    liveUrl: null,
    summary:
      "End-to-end ISP subscriber management, multi-tier billing, Razorpay payment processing, eKYC verification, and real-time provider API orchestration.",
    stack: [
      "Vue.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MySQL",
      "Razorpay",
      "Surepass",
      "RailTel APIs",
      "Linux",
      "Nginx",
    ],
    highlights: [
      "Developed full-stack subscription, recharge, renewal, invoice generation, operator wallet deduction, and consultant commission workflows backed by PostgreSQL and MySQL.",
      "Integrated Razorpay payment processing, portal redirection, and transaction state handling.",
      "Integrated Surepass Aadhaar eKYC verification and real-time RailTel/ISP provider APIs for live subscriber status and plan workflows.",
      "Supported deployments and issue resolution on Linux and Nginx production servers.",
    ],
  },
  {
    id: "hepi-tv",
    title: "HEPI TV",
    subtitle: "Web Launcher and Companion App",
    category: "IPTV & Smart TV",
    previewType: "launcher",
    githubUrl: "https://github.com/Prathyukatta",
    liveUrl: null,
    summary:
      "Interactive TV launcher featuring Live TV and customer ordering workflows with WhatsApp alerts and pro-rata subscription plan-change billing.",
    stack: [
      "Vue.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "WhatsApp Notifications",
      "Linux",
      "Nginx",
      "APK",
      "IPK",
      "WGT",
      "ADB",
    ],
    highlights: [
      "Built Live TV and customer ordering launcher modules with automated WhatsApp order notifications.",
      "Implemented the Companion app plan-change flow computing pro-rata unused plan credit and adjusted payable amount.",
      "Built automated plan-expiry calculations to determine each subscriber's validity end date.",
    ],
  },
  {
    id: "iptv-packaging",
    title: "IPTV Cross-Platform Apps",
    subtitle: "Application Development, Packaging and Installation",
    category: "Cross-Platform TV",
    previewType: "packaging",
    githubUrl: "https://github.com/Prathyukatta",
    liveUrl: null,
    summary:
      "Multi-platform Smart TV application packaging, ADB provisioning, and device connectivity troubleshooting across Android TV, LG webOS, and Samsung Tizen.",
    stack: [
      "Android Studio",
      "Tizen Studio",
      "LG webOS",
      "ADB",
      "APK",
      "IPK",
      "WGT",
    ],
    highlights: [
      "Built and updated Android APK, LG webOS IPK, and Samsung Tizen WGT application packages.",
      "Installed APKs via ADB and IPK/WGT packages via platform tools, troubleshooting installation and device connectivity issues.",
    ],
  },
  {
    id: "sms-crm-drm",
    title: "SMS CRM & DRM",
    subtitle: "Subscriber and Service Management",
    category: "CRM & DRM",
    previewType: "crm",
    githubUrl: "https://github.com/Prathyukatta",
    liveUrl: null,
    summary:
      "Subscriber lifecycle, validity & wallet controls, Razorpay payments, and synchronized DRM search and pagination workflows.",
    stack: [
      "JavaScript",
      "Vue.js",
      "Node.js",
      "Express.js",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "Razorpay",
    ],
    highlights: [
      "Developed SMS CRM features for subscriber validity, payments, wallets, and provider changes integrated with Razorpay.",
      "Enhanced DRM search, pagination, and organization capabilities and built subscriber synchronization.",
      "Integrated and tested REST APIs and resolved frontend and backend issues.",
    ],
  },
];

export const domains = [
  {
    title: "ISP Platforms",
    description:
      "ISP Management, Subscription Billing, Recharge & Renewal, Provider Integrations",
  },
  {
    title: "Payments & FinTech",
    description:
      "Razorpay, Wallets, Operator Deductions, Commission Distribution, Pro-rata Pricing",
  },
  {
    title: "IPTV & OTT",
    description:
      "Live TV, Launchers, SMS CRM, DRM, Subscriber Management",
  },
  {
    title: "Cross-Platform TV",
    description: "Android TV (APK), LG webOS (IPK), Samsung Tizen (WGT)",
  },
];

export const education = {
  degree: "Bachelor of Technology in Computer Science and Engineering",
  institution: "Amrita Sai Institute of Science and Technology",
  period: "April 2020 – June 2024",
  cgpa: "8.0",
};

export const certificationsAndAchievements = [
  {
    title: "Software Developer Intern; JavaScript, SQL and CSS Certifications",
    issuer: "HackerRank",
    kind: "Certification",
    period: "Verified Credentials",
  },
  {
    title: "Web Development Bootcamp",
    issuer: "Pantech e-Learning",
    kind: "Certification",
    period: "Training Program",
  },
  {
    title: "Gold Medalist, State-Level Powerlifting",
    issuer: "Amaravathi Power Lifting Association of Andhra Pradesh",
    kind: "Achievement",
    period: "State Championship",
  },
];
