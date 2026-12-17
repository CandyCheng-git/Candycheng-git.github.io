/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

// Summary And Greeting Section

const illustration = {
  animated: false
};

const greeting = {
  username: "Candy Cheng",
  title: "Hi, I'm Candy",
  subTitle: emoji(
    "Software Engineer | Backend & APIs\nI build APIs, SQL, cloud, automation."
  ),
  resumeLink: "https://www.linkedin.com/in/lok-tung-c-hk/",
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/candycheng-git",
  linkedin: "https://www.linkedin.com/in/lok-tung-c-hk/",
  gmail: "candycheng.it@gmail.com",
  kaggle: "https://www.kaggle.com/candychengkaggle",
  jsfiddle: "https://jsfiddle.net/u/candycheng_js/fiddles/",
  display: true
};

// Skills Section

const skillsSection = {
  title: "What I Build",
  subTitle:
    "Backend, APIs, SQL, cloud, testing, reporting.",
  skills: [
    emoji("⚡ Build web apps and dashboards for real workflows"),
    emoji("⚡ Design REST APIs, backend logic, authentication/RBAC, and clear contracts"),
    emoji("⚡ Optimise SQL reports, data checks, and automation"),
    emoji("⚡ Support AWS, Azure, Docker, CI/CD, and deployments"),
    emoji("⚡ Use Angular, .NET, React, Node, Laravel, and SQL"),
    emoji("⚡ Turn unclear needs into tested releases and docs")
  ],

  softwareSkills: [
    { skillName: "HTML5", fontAwesomeClassname: "fab fa-html5" },
    { skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt" },
    { skillName: "Sass", fontAwesomeClassname: "fab fa-sass" },
    { skillName: "Tailwind CSS", fontAwesomeClassname: "fas fa-wind" },

    { skillName: "JavaScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "TypeScript", fontAwesomeClassname: "fas fa-code" },
    { skillName: "Angular", fontAwesomeClassname: "fab fa-angular" },
    { skillName: "React", fontAwesomeClassname: "fab fa-react" },
    { skillName: "React Native", fontAwesomeClassname: "fab fa-react" },
    { skillName: "Vue.js", fontAwesomeClassname: "fab fa-vuejs" },
    { skillName: "Node.js", fontAwesomeClassname: "fab fa-node" },
    { skillName: "npm", fontAwesomeClassname: "fab fa-npm" },

    { skillName: "PHP", fontAwesomeClassname: "fab fa-php" },
    { skillName: "Laravel", fontAwesomeClassname: "fab fa-laravel" },
    { skillName: "Livewire", fontAwesomeClassname: "fas fa-bolt" },

    { skillName: "C#", fontAwesomeClassname: "fas fa-code" },
    { skillName: ".NET / ASP.NET Core", fontAwesomeClassname: "fas fa-server" },

    { skillName: "Microsoft SQL Server", fontAwesomeClassname: "fas fa-database" },
    { skillName: "Oracle Database", fontAwesomeClassname: "fas fa-database" },
    { skillName: "Umbraco CMS", fontAwesomeClassname: "fas fa-sitemap" },

    { skillName: "Git", fontAwesomeClassname: "fab fa-git-alt" },
    { skillName: "GitHub Actions / CI", fontAwesomeClassname: "fab fa-github" },
    { skillName: "Docker", fontAwesomeClassname: "fab fa-docker" },

    { skillName: "AWS", fontAwesomeClassname: "fab fa-aws" },
    { skillName: "Azure / Azure DevOps", fontAwesomeClassname: "fab fa-microsoft" },

    { skillName: "Python", fontAwesomeClassname: "fab fa-python" },
    { skillName: "Firebase", fontAwesomeClassname: "fas fa-fire" }
  ],
  display: true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Kaplan Business School",
      logo: require("./assets/images/kaplanLogo.png"),
      subHeader: "Master of IT - Analytics",
      duration: "Jul 2024 – Apr 2026",
      desc: "Analytics, cloud, and delivery.",
      descBullets: ["CGPA: 6.67 / 7.0", "Academic Excellence Award"]
    },
    {
      schoolName: "Staffordshire University",
      logo: require("./assets/images/staffordshireLogo.png"),
      subHeader: "BSc (Hons) Computer Science",
      duration: "Completed Jun 2019",
      desc: "Completed alongside industry work.",
      descBullets: []
    },
    {
      schoolName: "CUHK SCOPE",
      logo: require("./assets/images/cuhkscopeLogo.png"),
      subHeader: "Higher Diploma - Network & Mobile",
      duration: "Completed Mar 2015",
      desc: "Networking, mobile, systems, and code.",
      descBullets: ["CGPA: 3.0 / 4.0"]
    }
  ]
};

// Top stacks / proficiency bars

const techStack = {
  viewSkillBars: true,
  experience: [
    { Stack: "Backend & API Development", progressPercentage: "88%" },
    { Stack: "SQL / Database Systems", progressPercentage: "88%" },
    { Stack: "Full-Stack Web Development", progressPercentage: "85%" },
    { Stack: "Cloud & DevOps", progressPercentage: "75%" },
    { Stack: "Data Automation & Analytics", progressPercentage: "75%" }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  title: "Experience",
  subtitle:
    "8+ yrs in backend, APIs, SQL, cloud.",
  display: true,
  experience: [
    {
      role: "Software Engineer",
      company: "NostraData Pty Ltd",
      companylogo: require("./assets/images/nostradataLogo.png"),
      date: "Jul-Aug 2026",
      desc:
        "Laravel/PostgreSQL healthcare platform modernisation and API integration.",
      descBullets: [
        "PHP 8.5 / Laravel 13 / PostgreSQL 18 with Blade + Bootstrap 5.3",
        "Resolved 3 API contract divergences across legacy-migration and new API work",
        "Validated bearer authentication, RBAC/authorization, migrations, and regression behaviour with PHPUnit"
      ]
    },
    {
      role: "Database Reporting & AI",
      company: "ONCALL Interpreters & Translators",
      companylogo: require("./assets/images/oncallLogo.png"),
      date: "Jun-Jul 2026",
      desc:
        "SQL reporting and AI call testing.",
      descBullets: [
        "3 technology vendors", 
        "5 UAT scenario ", 
        "SQL, JSON/CSV and conversational-AI validation"
      ]
    },
    {
      role: "Full-Stack Engineer",
      company: "Camfor",
      companylogo: require("./assets/images/camforLogo.png"),
      bannerColor: "rgb(18 168 157)",
      date: "Nov 2024-Present",
      desc:
        "IoT telemetry dashboards and API integration.",
      descBullets: [
        "HarvestPro WaterSense — irrigation and environmental sensor monitoring",
        "PHP 8.2 · Laravel · Livewire 3 · Tailwind CSS 3 · MySQL 8",
        "REST API integration, scheduled polling/cache pipeline, SQL reporting views and Docker/Nginx delivery"
      ]
    },
    {
      role: "Backend & Data",
      company: "Star Promotional Products",
      companylogo: require("./assets/images/starpromoLogo.png"),
      date: "Jun-Sep 2025",
      desc:
        "Product data automation.",
      descBullets: [
        "10,000+ products",
        "multiple supplier feeds, pricing tiers, decoration rules and SEO metadataCamfor"
      ]
    },
    {
      role: "Software Engineer",
      company: "KLN Logistics Group Limited",
      companylogo: require("./assets/images/kerryLogo.png"),
      date: "2019-2024",
      desc:
        "Enterprise systems for 10,000+ users.",
      descBullets: [
        "ASP.NET Core · Vue.js · React Native · TypeScript",
        "Microsoft SQL Server · Oracle Database · AWS · Azure DevOps · Umbraco CMS",
        "5+ enterprise systems · 5+ departments · 3+ development teams · 10,000+ users"
      ]
    },
    {
      role: "Programmer",
      company: "Lik On Security Ltd",
      companylogo: require("./assets/images/likonLogo.png"),
      date: "2017-2019",
      desc:
        "HRMS workflow systems.",
      descBullets: [
        "3 HR workflow domains",
        "incident tracking, approval workflows and role-based access"
      ]
    },
    {
      role: "IT Support Assistant",
      company: "Speedy Group",
      companylogo: require("./assets/images/SpeedyGroup.png"),
      date: "2015-2017",
      desc:
        "School IT support.",
      descBullets: [
        "2 public-school campuses",
        "Linux/Windows support and PHP workflow automation"
      ]
    },
    {
      role: "Website Developer",
      company: "Self-Employed",
      companylogo: require("./assets/images/logo.png"),
      date: "2017-Present",
      desc:
        "Small-business websites.",
      descBullets: [
        "Web/e-commerce projects across product, category, multilingual content, media and administration workflows"
      ]
    }
  ]
};

// Flagship professional work

const bigProjects = {
  title: "Flagship Work",
  subtitle:
    "Selected work with measurable impact.",
  projects: [
    {
      image: require("./assets/images/nostradataLogo.png"),
      projectName: "Healthcare API Modernisation",
      projectDesc:
        "Sanitised case study: Laravel/PostgreSQL migration, API contracts, auth/RBAC, and regression testing."
    },
    {
      image: require("./assets/images/camforLogo.png"),
      projectName: "HarvestPro WaterSense",
      projectDesc:
        "Built a Dockerised Laravel/Livewire IoT dashboard integrating IoT/LoRa APIs, MySQL reporting views, scheduled polling/caching, and Chart.js."
    },
    {
      image: require("./assets/images/project_edgekitchens.png"),
      projectName: "Edge Kitchens Website",
      projectDesc:
        "Built a responsive SEO lead website.",
      footerLink: [
        {
          name: "Live Website",
          url: "https://edgekitchensandbathrooms.com.au/"
        }
      ]
    },
    {
      image: require("./assets/images/kerryLogo.png"),
      projectName: "KLN Enterprise Systems",
      projectDesc:
        "Built HR, finance, and CMS systems using ASP.NET Core, Vue, React Native, SQL Server/Oracle, AWS, Azure DevOps, and Umbraco."
    }
  ],
  display: true
};

// Selected GitHub / portfolio projects

const projectCurationSection = {
  title: "Selected Projects",
  subtitle:
    "Public projects in backend APIs, full-stack delivery, SQL, and data engineering.",
  display: true,
  highlights: [
    "Source code, documentation, and verification assets on GitHub.",
    "Local demos and planned work are described in each repository."
  ],
  projects: [
    {
      title: "Multi-Tenant Event API",
      subtitle: "Backend API | Tenant Isolation + Testing",
      description:
        "Built an independent event-booking API with organisation isolation, capacity checks, duplicate-booking handling, and Melbourne daylight-saving-aware time conversion.",
      tags: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "PostgreSQL", "Docker Compose", "xUnit", "GitHub Actions"],
      badge: "independent backend project",
      proof: "tenant query filters, HTTP contracts, booking rules, regression tests",
      featuredMetric: "Tenant isolation + booking rules",
      github: "https://github.com/CandyCheng-git/multi-tenant-event-api"
    },
    {
      title: "SearchOps Job Platform",
      subtitle: "Job Platform | Full-Stack + CI",
      description:
        "Built a local full-stack job platform with search APIs, SEO-ready job pages, conversion analytics, A/B testing, request logs, metrics, and Playwright E2E coverage.",
      tags: ["TypeScript 5.x", "Node.js 20 CI", "Express 4", "Next.js 16", "React 18", "PostgreSQL 15", "Docker", "GitHub Actions", "Vitest", "Supertest", "Playwright"],
      badge: "full-stack platform",
      proof: "search API, SEO, analytics, observability, CI workflow, E2E tests",
      featuredMetric: "Search + SEO + E2E",
      github: "https://github.com/CandyCheng-git/Searchops-Job-Platform"
    },
    {
      title: "Global360 TODO List",
      subtitle: "Angular + .NET Assessment",
      description:
        "Built an Angular/.NET TODO app with add/delete flows, validation, loading/error states, in-memory storage, Docker Compose, and frontend/backend tests.",
      tags: ["Angular 21", ".NET 9 Web API", "C#", "Docker", "Swagger", "xUnit", "Vitest", "Testing"],
      badge: "full-stack",
      proof: "frontend, backend, API, tests",
      featuredMetric: "Built and tested",
      github: "https://github.com/CandyCheng-git/global360-todo-list"
    },
    {
      title: "C# API Contract Demo",
      subtitle: "Backend API Design | ASP.NET Core",
      description:
        "Built a support-ticket API with documented contracts, rule-based and simulated quality validation, structured errors, and a Postman collection.",
      tags: ["C#", "ASP.NET Core", "Swagger", "Validation", "Postman"],
      badge: "backend",
      proof: "request/response contracts, validation, integration guide, Postman assets",
      featuredMetric: "Clean API contracts",
      github: "https://github.com/CandyCheng-git/Csharp-API-Contract-Demo"
    },
    {
      title: "SQL Report Optimizer Demo",
      subtitle: "Database Performance | SQL Server",
      description:
        "Compared raw-table reporting, index tuning, and summary-table retrieval with incremental refresh, documenting SQL Server timing and logical reads.",
      tags: ["T-SQL", "SQL Server", "Indexing", "Summary Tables", "Stored Procedures", "Incremental Refresh"],
      badge: "sql performance",
      proof: "baseline measurements, query/index tuning, summary-table design, refresh procedure",
      featuredMetric: "Reporting design + benchmark evidence",
      github: "https://github.com/CandyCheng-git/MSSQL-Report-Optimizer-Demo"
    },
    {
      title: "End-to-End Sales Analytics Pipeline",
      subtitle: "Data Engineering | Python + DuckDB + dbt",
      description:
        "Implemented Olist source profiling, audited Bronze ingestion, and 11 dbt Silver models. Full-data validation runs locally; CI uses synthetic fixtures. Olist Gold marts and Power BI remain planned.",
      tags: ["Python 3.12", "SQL", "DuckDB", "dbt Core", "Docker Compose", "pytest", "GitHub Actions"],
      badge: "data engineering · M0–M3",
      proof: "9-source ingestion, audit reconciliation, 11 Silver models, fixture-based CI",
      featuredMetric: "9 sources · 11 Silver models",
      github: "https://github.com/CandyCheng-git/end-to-end-sales-analytics-pipeline"
    }
  ]
};

const selectedWorkSection = {
  display: true,
  title: "Selected Work",
  subtitle:
    "A focused selection of commercial and technical software engineering work.",
  categories: [
    "Featured",
    "Backend & API",
    "Full-Stack",
    "System Design",
    "SQL & Data",
    "AI / ML",
    "Web",
    "All"
  ],
  projects: [
    {
      title: "Healthcare API Modernisation",
      description:
        "Sanitised commercial case study: modernised legacy healthcare flows into Laravel/PostgreSQL patterns and verified REST API behaviour against specifications and legacy flows, resolving contract, authentication, authorization, and response-parity gaps.",
      companyName: "NostraData Pty Ltd",
      categories: ["Backend & API", "SQL & Data", "System Design"],
      featured: true,
      tags: ["PHP 8.5", "Laravel 13", "PostgreSQL 18", "Blade + Bootstrap 5.3", "REST + OpenAPI", "Bearer Auth + RBAC", "PHPUnit 12.5", "Docker Compose"],
      badge: "sanitised commercial case study",
      proof: "legacy migration, API contract conformance, auth/RBAC debugging, regression protection",
      featuredMetric: "3 API contract divergences resolved",
      github: null,
      demo: null,
      image: require("./assets/images/nostradataLogo.png")
    },
    {
      title: "HarvestPro WaterSense — IoT Monitoring Dashboard",
      description:
        "Built a Dockerised Laravel/Livewire dashboard for irrigation and environmental sensor monitoring. Integrated IoT/LoRa REST APIs, scheduled polling/caching, MySQL relational schemas and reporting views, and Chart.js time-series telemetry.",
      companyName: "Camfor",
      categories: ["Full-Stack", "Backend & API", "SQL & Data", "Web"],
      featured: true,
      tags: ["PHP 8.2", "Laravel", "Livewire 3", "Tailwind CSS 3", "MySQL 8", "Chart.js", "REST APIs", "OpenAPI 3.1", "Docker"],
      badge: "commercial iot",
      proof: "Docker Compose, Nginx 1.27, Node.js 20, Vite, polling/cache pipeline, SQL reporting views",
      featuredMetric: "4 IoT monitoring domains",
      github: null,
      demo: null,
      image: require("./assets/images/camforLogo.png")
    },
    {
      title: "Edge Kitchens Website",
      description:
        "Built and shipped a responsive lead-generation website focused on mobile usability, service discovery, and SEO.",
      companyName: "Edge Kitchens and Bathrooms",
      categories: ["Web"],
      featured: false,
      tags: ["Responsive Web", "SEO", "Client Delivery"],
      badge: "client website",
      proof: "production website, responsive UX, lead-generation flow",
      featuredMetric: "Live production website",
      github: null,
      demo: "https://edgekitchensandbathrooms.com.au/",
      image: require("./assets/images/project_edgekitchens.png")
    },
    {
      title: "KLN Enterprise Systems",
      description:
        "Built and maintained enterprise HR, finance, mobile, and CMS workflows supporting 10,000+ users across multiple departments.",
      companyName: "KLN Logistics Group Limited",
      categories: ["Full-Stack", "Backend & API", "SQL & Data", "Web"],
      featured: true,
      tags: ["ASP.NET Core", "Vue.js", "React Native", "TypeScript", "SQL Server", "Oracle Database", "AWS", "Azure DevOps", "Umbraco CMS"],
      badge: "enterprise systems",
      proof: "enterprise workflows, mobile delivery, SQL/Oracle data, cloud/DevOps, cross-team delivery",
      featuredMetric: "10,000+ users across 5+ departments",
      github: null,
      demo: null,
      image: require("./assets/images/kerryLogo.png")
    },
    {
      title: "Multi-Tenant Event API",
      description:
        "Built an independent event-booking API with organisation isolation, capacity checks, duplicate-booking handling, and Melbourne daylight-saving-aware time conversion.",
      companyName: null,
      categories: ["Backend & API", "SQL & Data"],
      featured: true,
      tags: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "PostgreSQL", "Docker Compose", "xUnit", "GitHub Actions"],
      badge: "independent backend project",
      proof: "tenant query filters, HTTP contracts, booking rules, regression tests",
      featuredMetric: "Tenant isolation + booking rules",
      github: "https://github.com/CandyCheng-git/multi-tenant-event-api",
      demo: null,
      image: null
    },
    {
      title: "Centralised Patient Monitoring",
      description:
        "Designed a healthcare monitoring workflow from requirements through ERD, validation rules, reporting, and proposed .NET architecture.",
      companyName: null,
      categories: ["System Design", "SQL & Data"],
      featured: false,
      tags: ["SQL Server", "ERD", "Data Modelling", "Validation", "Healthcare", "ASP.NET Core (Proposed)"],
      badge: "system design case study",
      proof: "requirements, ERD, workflow, validation, reporting",
      featuredMetric: "Hospital → Patient → Encounter → DailyLog",
      github: "https://github.com/CandyCheng-git/centralised-patient-monitoring-system",
      demo: "https://vic-care-flow.lovable.app/",
      image: null
    },
    {
      title: "SearchOps Job Platform",
      description:
        "Built a local full-stack job platform with search APIs, SEO-ready job pages, conversion analytics, A/B testing, request logs, metrics, and Playwright E2E coverage.",
      companyName: null,
      categories: ["Full-Stack", "Backend & API", "SQL & Data", "Web"],
      featured: true,
      tags: ["TypeScript 5.x", "Node.js 20 CI", "Express 4", "Next.js 16", "React 18", "PostgreSQL 15", "Docker", "GitHub Actions", "Vitest", "Supertest", "Playwright"],
      badge: "full-stack platform",
      proof: "search API, SEO, analytics, observability, CI workflow, E2E tests",
      featuredMetric: "Search + SEO + E2E",
      github: "https://github.com/CandyCheng-git/Searchops-Job-Platform",
      demo: null,
      image: null
    },
    {
      title: "End-to-End Sales Analytics Pipeline",
      description:
        "Implemented Olist source profiling, audited Bronze ingestion, and 11 dbt Silver models. Full-data validation runs locally; CI uses synthetic fixtures. Olist Gold marts and Power BI remain planned.",
      companyName: null,
      categories: ["SQL & Data"],
      featured: true,
      tags: ["Python 3.12", "SQL", "DuckDB", "dbt Core", "Docker Compose", "pytest", "GitHub Actions"],
      badge: "data engineering · M0–M3",
      proof: "9-source ingestion, audit reconciliation, 11 Silver models, fixture-based CI",
      featuredMetric: "9 sources · 11 Silver models",
      github: "https://github.com/CandyCheng-git/end-to-end-sales-analytics-pipeline",
      demo: null,
      image: null
    },
    {
      title: "ClinicFlow — Requirements & System Design",
      description:
        "Documented beauty-clinic workflows for customer records, appointments, vouchers, session deductions, and correction history. Produced requirements, ERD, API design, acceptance criteria, and a test plan; application implementation has not started.",
      companyName: null,
      categories: ["System Design", "SQL & Data"],
      featured: false,
      tags: ["Requirements", "Business Rules", "ERD", "API Design", "Acceptance Criteria", "Test Planning"],
      badge: "documentation & design",
      proof: "BRD/SRS, workflow decisions, data model, proposed architecture, test cases",
      featuredMetric: "Design documented · implementation planned",
      github: "https://github.com/CandyCheng-git/clinic-flow",
      demo: null,
      image: null
    },
    {
      title: "Global360 TODO List",
      description:
        "Built an Angular/.NET TODO app with add/delete flows, validation, loading/error states, in-memory storage, Docker Compose, and frontend/backend tests.",
      companyName: null,
      categories: ["Full-Stack", "Backend & API", "Web"],
      featured: false,
      tags: ["Angular 21", ".NET 9 Web API", "C#", "Docker", "Swagger", "xUnit", "Vitest", "Testing"],
      badge: "full-stack",
      proof: "frontend, backend, API, tests",
      featuredMetric: "Built and tested",
      github: "https://github.com/CandyCheng-git/global360-todo-list",
      demo: null,
      image: null
    },
    {
      title: "C# API Contract Demo",
      description:
        "Built a support-ticket API with documented contracts, rule-based and simulated quality validation, structured errors, and a Postman collection.",
      companyName: null,
      categories: ["Backend & API"],
      featured: false,
      tags: ["C#", "ASP.NET Core", "Swagger", "Validation", "Postman"],
      badge: "backend",
      proof: "request/response contracts, validation, integration guide, Postman assets",
      featuredMetric: "Clean API contracts",
      github: "https://github.com/CandyCheng-git/Csharp-API-Contract-Demo",
      demo: null,
      image: null
    },
    {
      title: "SQL Report Optimizer Demo",
      description:
        "Compared raw-table reporting, index tuning, and summary-table retrieval with incremental refresh, documenting SQL Server timing and logical reads.",
      companyName: null,
      categories: ["SQL & Data"],
      featured: false,
      tags: ["T-SQL", "SQL Server", "Indexing", "Summary Tables", "Stored Procedures", "Incremental Refresh"],
      badge: "sql performance",
      proof: "baseline measurements, query/index tuning, summary-table design, refresh procedure",
      featuredMetric: "Reporting design + benchmark evidence",
      github: "https://github.com/CandyCheng-git/MSSQL-Report-Optimizer-Demo",
      demo: null,
      image: null
    },
    {
      title: "C# Promotion Engine",
      description:
        "Built composable pricing rules for member discounts, coupons, shipping thresholds, and conflict handling, with xUnit edge-case tests.",
      companyName: null,
      categories: ["Backend & API"],
      featured: false,
      tags: ["C#", "OOP", "Business Logic", "Pricing", "Rules Engine", "xUnit"],
      badge: "business rules",
      proof: "rule pipeline, validation, coupon conflicts, xUnit edge cases",
      featuredMetric: "Rules made testable",
      github: "https://github.com/CandyCheng-git/Csharp-Promotion-Engine",
      demo: null,
      image: null
    },
    {
      title: "Car Price Prediction",
      description:
        "Regression ML price model.",
      companyName: null,
      categories: ["AI / ML"],
      featured: false,
      tags: ["Python", "Pandas", "Scikit-learn", "Regression", "Jupyter"],
      badge: "applied ml",
      proof: "EDA, modelling, evaluation",
      featuredMetric: "Applied ML with business context",
      github: "https://github.com/CandyCheng-git/AI-ML-Car_Price_Prediction-Assessment-2025-01",
      demo: null,
      image: null
    },
    {
      title: "Software Engineering Fundamentals Lab",
      description:
        "Explored software engineering fundamentals through runnable Python, SQL, and JavaScript examples, covering numeric precision, database joins and N+1 queries, async/await, browser storage, and frontend performance. Documented expected behaviour, observed results, and remaining questions with browser demos and recorded evidence.",
      companyName: null,
      categories: ["Full-Stack", "Backend & API", "SQL & Data", "Web"],
      featured: false,
      tags: ["Python", "SQL", "JavaScript", "Django", "SQLite", "Browser Performance"],
      badge: "full-stack engineering lab",
      proof: "runnable examples, browser demos, recorded observations",
      featuredMetric: "Fundamentals tested with evidence",
      github: "https://github.com/CandyCheng-git/software-engineering-fundamentals-lab",
      demo: null,
      image: null
    }
  ]
};

// Achievement Section

const achievementSection = {
  title: emoji("Certifications & Awards 🏆"),
  subtitle:
    "Proof of learning and delivery.",
  achievementsCards: [
    {
      title: "Academic Excellence Award",
      subtitle: "Kaplan - Master of IT, 2026",
      image: require("./assets/images/kaplanLogo.png"),
      imageAlt: "Kaplan Business School",
      footerLink: []
    },
    {
      title: "Outstanding Developer Award — Silver",
      subtitle: "Kerry Logistics — 2021",
      image: require("./assets/images/award_kerry.png"),
      imageAlt: "Kerry Logistics Award",
      footerLink: []
    },
    {
      title: "Introduction to Artificial Intelligence",
      subtitle: "NSW Government — Jul 2025",
      image: require("./assets/images/cert_ai_nsw.png"),
      imageAlt: "NSW Government AI Certificate",
      footerLink: []
    },
    {
      title: "Google Cloud AI Bootcamp Series",
      subtitle: "Certificate — Sep 2024",
      image: require("./assets/images/cert_google_cloud_ai.png"),
      imageAlt: "Google Cloud AI Bootcamp",
      footerLink: []
    }
  ],
  display: true
};

// Resume Section

const resumeSection = {
  title: "Resume",
  subtitle:
    "Backend, SQL, cloud, and automation.",
  display: true
};

// Contact Section

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Open to software roles.",
  email_address: "candycheng.it@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  projectCurationSection,
  selectedWorkSection,
  bigProjects,
  achievementSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
