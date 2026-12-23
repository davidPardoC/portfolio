export interface Role {
  title: string;
  period: string;
  description: string;
  tags: string[];
}

export interface Company {
  name: string;
  /** Used where space is tight. */
  shortName?: string;
  /** Overall period, for companies with more than one role. */
  period?: string;
  tenure?: string;
  location?: string;
  type: string;
  summary?: string;
  /** False for work that was not at a company, such as freelancing. */
  employer: boolean;
  roles: Role[];
}

export const companies: Company[] = [
  {
    name: "CookUnity",
    type: "full-time",
    tenure: "Current",
    summary: "A meal subscription platform.",
    employer: true,
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Aug 2026 — Present",
        description:
          "Building backend and platform capabilities that make CookUnity's meal discovery and subscription experiences more personalized and reliable. My work spans menu ranking and recommendations, customer preferences and consent, and the services and internal tools behind these experiences. Also helped improve production reliability and performance as these systems scale.",
        tags: ["Backend", "Platform", "Personalization", "Recommendations", "Reliability"],
      },
    ],
  },
  {
    name: "Rappi",
    period: "Oct 2021 — Aug 2026",
    location: "Remote",
    type: "full-time",
    tenure: "4 yrs 11 mos",
    summary: "One of Latin America's leading super apps. Grew from Senior Software Engineer to Tech Lead.",
    employer: true,
    roles: [
      {
        title: "Tech Lead — Compensations Team",
        period: "Nov 2023 — Aug 2026",
        description:
          "Led technical decisions and mentored developers on the Compensations Team. Architected and maintained critical internal tools, streamlining financial operations and reducing manual workload.",
        tags: ["Technical Leadership", "Architecture", "Mentoring", "Internal Tools"],
      },
      {
        title: "Senior Software Engineer — Web Team",
        period: "Oct 2021 — Nov 2023",
        description:
          "Built a server-side rendered web app with Next.js and Node.js, full-stack apps with React and Node.js, and backend services with Node.js, Go, Kotlin, PostgreSQL and Kafka. Implemented a PWA in a micro-frontend architecture for the entire Rappi web app, and improved web performance through server-side and service worker caching.",
        tags: ["Next.js", "React", "Node.js", "Go", "Kotlin", "PostgreSQL", "Kafka", "Micro-frontends", "PWA"],
      },
    ],
  },
  {
    name: "Pentview",
    location: "Ecuador",
    type: "full-time",
    tenure: "1 yr 2 mos",
    summary: "A white-label CRM system. Grew from Software Developer to Lead Full Stack Developer.",
    employer: true,
    roles: [
      {
        title: "Lead Full Stack Developer",
        period: "Sep 2020 — Oct 2021",
        description:
          "Became Lead Full Stack Developer in March 2021. Developed a real-time platform using WebSockets, implemented landing pages with React and SSG frameworks like Gatsby, and built full-stack internal tools for the company.",
        tags: ["React", "Gatsby", "WebSockets", "Full-stack"],
      },
    ],
  },
  {
    name: "Freelance",
    location: "Loja, Ecuador",
    type: "contract",
    tenure: "1 yr 4 mos",
    employer: false,
    roles: [
      {
        title: "Software Developer",
        period: "Apr 2020 — Jul 2021",
        description:
          "Built full-stack web applications using the MERN stack (MongoDB, Express, React, Node.js) and PostgreSQL. Deployed serverless architectures on Firebase and containerized applications with Docker.",
        tags: ["MERN", "PostgreSQL", "Firebase", "Docker", "Node.js"],
      },
    ],
  },
  {
    name: "Universidad Técnica Particular de Loja",
    shortName: "UTPL",
    location: "Loja, Ecuador",
    type: "internship",
    tenure: "1 yr 6 mos",
    employer: true,
    roles: [
      {
        title: "Lead Intern Web Developer",
        period: "Apr 2019 — Sep 2020",
        description:
          "Started as an Intern Web Developer and became Lead Intern Web Developer in February 2020.",
        tags: ["Web Development"],
      },
    ],
  },
];

export const companyPeriod = (company: Company) =>
  company.period ?? company.roles[0].period;
