export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface FeaturedVideo {
  title: string;
  episode: string;
  pillar: string;
  youtubeId?: string;
  status: "published" | "upcoming";
}

export const siteConfig = {
  name: "Gerald Tuimaleali'ifano",
  shortName: "GT",
  domain: "geraldtui.com",
  email: "me@geraldtui.com",
  location: "Rarotonga, Cook Islands",
  timezone: "CKT (UTC-10) · NZ, AU & US West Coast overlap",
  tagline: "Senior Cloud Infrastructure & Platform Engineer",
  bio: "Senior Cloud Infrastructure & Platform Engineer with 13+ years across Fortune 500 and enterprise tech. I help engineering teams build resilient AWS, Kubernetes, and IaC foundations—and share candid lessons on tech careers and intentional living on YouTube.",
  links: {
    youtube: "https://www.youtube.com/@itsgeraldtui",
    github: "https://github.com/geraldtui",
    linkedin: "https://www.linkedin.com/in/geraldtui/",
  },
  availability: {
    badge: "AWS · Kubernetes · Terraform",
    status: "Senior Cloud Infrastructure Engineer",
    note: "13+ years in enterprise cloud · Creator & Tech Mentor",
  },
  stats: [
    {
      value: "13+ Years",
      label: "Enterprise Tech",
      detail: "Sysadmin to Senior Platform",
    },
    {
      value: "Fortune 500",
      label: "Enterprise Scale",
      detail: "Multi-region AWS & EKS",
    },
    {
      value: "CKA · AWS",
      label: "Cloud Certified",
      detail: "Kubernetes & Solutions Architect",
    },
    {
      value: "M.IT (Hons)",
      label: "First Class · 8.9/9.0",
      detail: "University of Auckland",
    },
  ],
  services: [
    {
      kicker: "ENGINEERING CRAFT",
      title: "Cloud & Platform Engineering",
      description:
        "Over a decade designing, stabilizing, and scaling enterprise cloud infrastructure—from multi-region Kubernetes platforms to modern Infrastructure-as-Code and developer workflows.",
      bullets: [
        "Multi-region AWS / EKS architecture, reliability & observability",
        "Terraform & Terragrunt Infrastructure-as-Code at enterprise scale",
        "Production CI/CD pipelines, platform governance & SRE practices",
        "Practical AI-assisted engineering & operational automation",
      ],
      ctaLabel: "View Full Track Record",
      href: "/resume",
    },
    {
      kicker: "MENTORSHIP & COMMUNITY",
      title: "Tech Careers, Speaking & 1:1 Guidance",
      description:
        "Sharing practical, no-fluff lessons from 13 years growing from junior sysadmin to Fortune 500 senior platform engineer—supporting engineers and Pasifika talent entering tech.",
      bullets: [
        "1:1 career strategy, CV/interview prep & senior growth guidance",
        "Navigating ANZ tech roles and independent contracting",
        "Pasifika tech mentorship, workshops & community leadership",
        "Podcasts, panels, and technical speaking collaborations",
      ],
      ctaLabel: "Start a Conversation",
      href: "#contact",
    },
  ],
  impactHighlights: [
    {
      metric: "99.99%",
      label: "Multi-Region EKS Uptime",
      context: "Workday · Platform Engineering",
      detail:
        "Engineered and operated highly available multi-region AWS EKS clusters supporting thousands of internal engineering services while cutting operational overhead by 50%.",
    },
    {
      metric: "Hours → Mins",
      label: "Terraform & Terragrunt IaC",
      context: "Workday · Infrastructure Automation",
      detail:
        "Standardized Infrastructure-as-Code across core platform deployments, slashing provisioning time from hours to minutes and unlocking higher team velocity.",
    },
    {
      metric: "60% Faster",
      label: "CI/CD & Test Automation",
      context: "Workday · Delivery & Quality",
      detail:
        "Architected production Jenkins pipelines that accelerated delivery by 60%, alongside a Python/Gherkin API test framework that cut regression time by 70%.",
    },
    {
      metric: "2024 Award",
      label: "Pasifika Tech Leadership",
      context: "Trustee & Tutor · Community Impact",
      detail:
        "Trustee and tutor for a Pasifika Tech Education Charity and recipient of the 2024 Workday Global Community Impact Award for mentoring Pacific students into tech.",
    },
  ],
  youtubePillars: [
    {
      number: "01",
      title: "Remote Contracting & Independence",
      description:
        "Moving from FTE to independent contractor, working with NZ/global clients from the Pacific, setting boundaries, and navigating the dateline.",
    },
    {
      number: "02",
      title: "Senior Tech & Career Wisdom",
      description:
        "Lessons from 13 years in cloud infrastructure, platform engineering, practical AI tooling, and staying sharp outside corporate theatre.",
    },
    {
      number: "03",
      title: "The Move & Island Reality",
      description:
        "Honest tradeoffs of moving from Auckland to Rarotonga—real cost of living, internet/power/dev setup, and expectations vs. reality.",
    },
    {
      number: "04",
      title: "Family, Money & Intentional Living",
      description:
        "Stepping off the golden-handcuffs ladder, designing a career around fatherhood and family, and building long-term generational wealth.",
    },
  ],
  // Add YouTube video IDs (e.g. youtubeId: "dQw4w9WgXcQ") once episodes are published
  featuredVideos: [
    {
      episode: "EP01",
      title: "Why I Left NZ to Move to the Cook Islands",
      pillar: "The Move & Island Reality",
      status: "upcoming",
    },
    {
      episode: "EP02",
      title: "The NZ Tech Job Hunt Playbook",
      pillar: "Senior Tech & Career Wisdom",
      status: "upcoming",
    },
    {
      episode: "EP03",
      title: "Finding Remote & Pacific Tech Work",
      pillar: "Remote Contracting & Independence",
      status: "upcoming",
    },
  ] as FeaturedVideo[],
  resume: {
    summary:
      "Senior Cloud Infrastructure & Platform Engineer and former IT Manager with a Master of Information Technology (First Class Honours) and 13+ years across Fortune 500 cloud platforms and enterprise infrastructure. Specialized in AWS, Kubernetes (EKS), Terraform/Terragrunt, CI/CD governance, and practical AI-assisted engineering.",
    experiences: [
      {
        role: "IT Ops Lead",
        company: "Author-it",
        location: "Remote",
        period: "Aug 2026 – Present",
        summary:
          "Leading the stabilisation and modernisation of Author-it's core cloud and IT infrastructure, partnering directly with engineering leadership to strengthen operational reliability and delivery.",
        highlights: [
          "Infrastructure Modernisation: Driving the stabilisation and modernisation of core production infrastructure, Infrastructure-as-Code, and automated operational workflows.",
          "Operational Reliability & Support: Overseeing production reliability, incident response, and on-call operational readiness across critical services.",
          "Technical Leadership: Partnering directly with executive leadership on infrastructure roadmap priorities, risk reduction, and engineering standards.",
        ],
      },
      {
        role: "Senior Software Development Engineer (Platform Engineering)",
        company: "Workday",
        location: "Auckland, New Zealand",
        period: "2023 – 2026",
        summary:
          "Provided strategic SRE and platform engineering for Workday's largest and fastest-scaling Kubernetes platform, supporting thousands of critical internal engineering services.",
        highlights: [
          "Enterprise Resilience & Architecture: Engineered and managed multi-region AWS EKS clusters achieving 99.99% uptime while reducing operational overhead by 50%.",
          "Infrastructure-as-Code: Standardized platform deployment using Terraform and Terragrunt, reducing provisioning time from hours to minutes.",
          "Delivery Strategy & Governance: Architected production CI/CD pipelines (Jenkins) that accelerated service delivery by 60% and improved team velocity by 50%.",
          "Leadership & Advocacy: Served as Scrum Master and Technical Product Owner; delivered internal keynotes and workshops on Kubernetes, AWS, and AI-assisted platform tooling.",
        ],
      },
      {
        role: "Software Engineer (Full-Stack)",
        company: "Workday",
        location: "Auckland, New Zealand",
        period: "2021 – 2023",
        summary:
          "Built and maintained an end-to-end tenant lifecycle management platform for Workday customers, focusing on automation, service reliability, and usability.",
        highlights: [
          "Quality Automation: Built a Python and Cucumber/Gherkin API test automation framework, cutting regression testing time by 70%.",
          "UI Modernization: Modernized the platform frontend (PrimeReact), delivering a major usability upgrade for 100+ customers.",
          "DevOps Automation: Streamlined end-to-end release workflows with Jenkins and Kubernetes across enterprise GitHub/Bitbucket governance standards.",
        ],
      },
      {
        role: "IT Manager",
        company: "Kiwiplan",
        location: "Auckland, New Zealand",
        period: "2019 – 2021",
        summary:
          "Led the ICT team and served as primary technical liaison to global C-suite leadership and enterprise clients across Kiwiplan's 200+ employee global organization.",
        highlights: [
          "Budget & Team Leadership: Owned annual IT budget, procurement, and mentored a team of five engineers through certifications and delivery milestones.",
          "5-Year IT Strategy: Co-authored and delivered a five-year IT Business Policy covering performance, security, disaster recovery, and scalability.",
          "Business Continuity: Executed Kiwiplan's COVID-19 business continuity plan within 24 hours, transitioning 200+ employees seamlessly to remote operations.",
        ],
      },
      {
        role: "Junior → Senior → Lead Systems Engineer",
        company: "Kiwiplan",
        location: "Auckland, New Zealand",
        period: "2014 – 2019",
        summary:
          "Progressed from Junior to Lead Engineer managing mission-critical global infrastructure, data center modernization, process automation, and client SLAs.",
        highlights: [
          "Cloud Migration & Modernization: Directed complete migration from on-premises MS Exchange to Microsoft 365 and modernized Dell/Cisco data center hardware.",
          "Operational Excellence: Launched Kiwiplan's first IT Helpdesk platform (Freshservice), centralizing 100% of support requests within 60 days.",
          "Automation: Automated core systems workflows with Bash, PowerShell, and Group Policy across VMware, Cisco Networking, Linux, Active Directory, and Checkpoint firewalls.",
        ],
      },
    ] as ExperienceItem[],
    skills: [
      {
        group: "Cloud & Containers",
        items: ["AWS (EKS, EC2, RDS, IAM)", "Kubernetes", "Docker", "Helm", "FluxCD"],
      },
      {
        group: "IaC & Delivery",
        items: ["Terraform", "Terragrunt", "Jenkins", "GitHub Actions", "Artifactory"],
      },
      {
        group: "Languages & Web",
        items: ["Python", "TypeScript / Node.js", "React / Next.js", "Bash / PowerShell", "SQL / MySQL"],
      },
      {
        group: "Systems & Leadership",
        items: ["Linux & Windows Server", "VMware", "SRE & Architecture", "IT Budgeting & SLAs", "Agile / Scrum"],
      },
    ],
    education: [
      {
        degree: "Master of Information Technology (First Class Honours)",
        school: "University of Auckland",
        year: "2021",
        note: "8.9 / 9.0 GPA · Completed part-time while working full-time",
      },
      {
        degree: "Postgraduate Certificate in Information Technology",
        school: "University of Auckland",
        year: "2018",
        note: "9.0 / 9.0 GPA",
      },
      {
        degree: "Bachelor of Science in Computer Science",
        school: "University of Auckland",
        year: "2013",
        note: "",
      },
    ],
    certifications: [
      {
        name: "Certified Kubernetes Administrator (CKA)",
        issuer: "Cloud Native Computing Foundation",
      },
      {
        name: "AWS Certified Solutions Architect – Associate",
        issuer: "Amazon Web Services",
      },
      {
        name: "Agile Scrum Master",
        issuer: "Certified Practitioner",
      },
    ],
    community: {
      role: "Trustee & Tutor — Pasifika Tech Education Charity",
      period: "2022 – Present",
      points: [
        "Appointed Trustee guiding strategic direction, funding proposals, sponsorships, and industry partnerships.",
        "Organized and hosted Tech Career Days for high school and university students at the Workday NZ office.",
        "Co-developed and taught culturally grounded workshops in software development, cybersecurity, infrastructure, and networking.",
      ],
    },
    awards: [
      "Workday Global Community Impact Award (2024)",
      "Toloa Tertiary Scholarship — Ministry for Pacific Peoples (2020)",
      "5× University of Auckland First in Course Awards (AWS Cloud Architecture, Software Programming, Strategic Entrepreneurship, Telecom Management, Project Management)",
    ],
  },
};
