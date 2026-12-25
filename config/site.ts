export const PROJECT_STATUS_LABELS = {
  done: "DONE",
  active: "ACTIVE",
  developing: "DEVELOPING",
  paused: "PAUSED",
  deprecated: "DEPRECATED",
  outdated: "OUTDATED",
} as const;

export type ProjectStatus = keyof typeof PROJECT_STATUS_LABELS;

export interface Project {
  name: string;
  technology: string[];
  description: string;
  github?: string;
  link?: string;
  status: ProjectStatus;
}

export const siteConfig = {
  name: "OnCloud Blog",
  url: "https://on-cloud.tw",
  description: "A place where I share my thoughts, tips, tricks, and tutorials",
  author: "OnCloud",
  githubRepo: "https://github.com/OnCloud125252/OnCloud-Blog",
  // Must match the actual ImageResponse size in app/api/og/route.tsx
  ogImage: { width: 900, height: 400 },

  links: {
    email: "mailto:oncloud@lazco.dev",
    github: "https://github.com/OnCloud125252",
    facebook: "https://www.facebook.com/oncloud125252",
    instagram: "https://instagram.com/oncloud125252",
    discord: "https://discord.com/users/755269122597585018",
    gravatar: "https://gravatar.com/oncloud125252",
  },

  home: {
    title: "Hello, I'm Alex Liao",
    description:
      "I'm a platform and full-stack engineer focused on cloud infrastructure, containerized deployment, and platform reliability. I build backend systems in Go and TypeScript, and write about what I learn along the way.",
    status:
      "Leading technology at Lazco · Based in Taiwan · Open to collaborations",
  },

  project: {
    title: "My Project",
    description: "Some of my projects that I'm working on",
    projects: [
      {
        name: "Lazco Cloud",
        technology: ["Bun", "Elysia", "PostgreSQL", "Next.js", "Proxmox VE"],
        description:
          "A VPS rental platform running on Lazco's own ASN (AS131630). I led the architecture and development: the backend and billing engine, a type-safe Proxmox VE SDK for VM lifecycle management, and physical infrastructure across two server rooms with 99.8%+ SLA.",
        link: "https://cloud.lazco.tw",
        status: "active",
      },
      {
        name: "Lazco Cloud CLI",
        technology: ["TypeScript", "Bun", "MCP"],
        description:
          "Manage Lazco Cloud resources from a terminal, a script, or an AI agent. Includes a local MCP server, and is published on npm as @lazco/cli.",
        link: "https://www.npmjs.com/package/@lazco/cli",
        github: "https://github.com/Lazco-Corporation/cloud-cli",
        status: "active",
      },
      {
        name: "Lazco Pages",
        technology: ["Next.js", "TypeScript", "Bun", "Elysia"],
        description:
          "Put a static website online from a folder, a zip, or an HTML file. Part of Lazco Labs, built on Lazco Cloud.",
        link: "https://lazco.page",
        status: "active",
      },
      {
        name: "cpa-secretguard",
        technology: ["Go"],
        description:
          "A CLIProxyAPI plugin that replaces secrets in model API requests with placeholders, and restores them in responses. Coding agents can read .env files and run commands with your keys, while the real secrets stay on your machine.",
        github: "https://github.com/OnCloud125252/cpa-secretguard",
        status: "active",
      },
      {
        name: "pi-side-chat",
        technology: ["TypeScript", "pi"],
        description:
          "An extension for the pi coding agent: /side and /btw open a side chat beside the main thread, with its own tools, model, and approvals.",
        link: "https://www.npmjs.com/package/@lazco/pi-side-chat",
        github: "https://github.com/Lazco-Corporation/pi-side-chat",
        status: "active",
      },
      {
        name: "pi-rich-model-selector",
        technology: ["TypeScript", "pi"],
        description:
          "An extension for the pi coding agent: a model picker that shows context size, price, thinking level, and key state, with starred models in your order.",
        link: "https://www.npmjs.com/package/@lazco/pi-rich-model-selector",
        github: "https://github.com/Lazco-Corporation/pi-rich-model-selector",
        status: "active",
      },
      {
        name: "Mingdao SIG 2.0 (MDSIG)",
        technology: [
          "Next.js",
          "TailwindCSS",
          "Express.js",
          "MongoDB",
          "TypeScript",
        ],
        description:
          "A campus community platform for Mingdao High School with more than 2,000 registered accounts, deployed on a two-node HA architecture that held 100% uptime for 6 months.",
        link: "https://sig.mingdao.edu.tw",
        github: "https://github.com/MingdaoSIG",
        status: "active",
      },
      {
        name: "CustomRC",
        technology: ["Bash", "Zsh"],
        description:
          "A shell configuration framework that merges modules into a monolithic cache with mtime-based rebuilds and cached tool initialization, bringing typical startup down to ~20–50ms. Around 3,000 lines of shell, AGPL-3.0 licensed.",
        github: "https://github.com/OnCloud125252/CustomRC",
        status: "active",
      },
      {
        name: "OnCloud Blog",
        technology: ["Next.js", "Shadcn-ui", "Tailwind.css", "TypeScript"],
        description: "My personal blog — the site you're looking at.",
        link: "https://on-cloud.tw",
        github: "https://github.com/OnCloud125252/OnCloud-Blog",
        status: "active",
      },
      {
        name: "NewMD",
        technology: ["Next.js", "Express.js", "MongoDB", "PWA"],
        description:
          "A beautiful & faster version of Mingdao High School's timetable website, with a primary/standby backend behind PM2. Continuously operated since 2022.",
        link: "https://newmd.eu.org",
        github: "https://github.com/NewMD-org",
        status: "done",
      },
      {
        name: "LLM-JSON-Translator",
        technology: ["Bun", "TypeScript", "Redis"],
        description:
          "An HTTP service that translates dynamic data-layer content (like backend API responses) with LLMs while preserving the original nested JSON structure. Features token-aware batch splitting, schema-validated output with automatic retries, and a two-layer memory + Redis cache.",
        github: "https://github.com/OnCloud125252/LLM-JSON-Translator",
        status: "done",
      },
      {
        name: "PickTrip",
        technology: ["NestJS", "MongoDB", "Redis", "AWS"],
        description:
          "An AI travel-planning startup I co-founded that reached the top 5% of a Y Combinator batch. I built the AI planning backend, itinerary optimization with PDDL constraint planning and simulated annealing, the data pipeline, and the AWS deployment.",
        status: "done",
      },
      {
        name: "MDGSA Running Program",
        technology: ["Next.js", "Firebase"],
        description:
          "A platform for Mingdao High School's 2025 graduation association that tracks running distance and leaderboards for students and teachers in real time.",
        github: "https://github.com/Lazco-Corporation/MDGSA-Running-Program",
        status: "done",
      },
      {
        name: "virtfusion",
        technology: ["TypeScript", "npm"],
        description:
          "A type-safe TypeScript client for the VirtFusion API, published on npm as @lazco/virtfusion.",
        link: "https://www.npmjs.com/package/@lazco/virtfusion",
        github: "https://github.com/Lazco-Corporation/VirtFusion",
        status: "done",
      },
      {
        name: "Component Manager",
        technology: ["Golang", "Shell script"],
        description:
          "A Go CLI that installs reusable JS, TS, and React components from remote repositories, and installs their dependencies with pnpm, bun, yarn, or npm.",
        github: "https://github.com/Lazco-Corporation/Component-Manager",
        status: "done",
      },
      {
        name: "APO2cDSP-ParametricEQ",
        technology: ["Bun", "TypeScript"],
        description:
          "A CLI tool that parses EqualizerAPO parametric EQ filters and converts them to CamillaDSP-compatible JSON format.",
        github: "https://github.com/OnCloud125252/APO2cDSP-ParametricEQ",
        status: "done",
      },
      {
        name: "Spacedesk Viewer",
        technology: ["Electron.js", "HTML", "CSS", "JavaScript"],
        description: "A spacedesk client app that can be used offline.",
        github: "https://github.com/OnCloud125252/Spacedesk-Viewer",
        status: "done",
      },
      {
        name: "Discord Bot Template",
        technology: ["Discord.js v14", "JavaScript"],
        description:
          "A starting point for a Discord bot with slash commands, a ChatGPT chat, a music player, and a tic-tac-toe game.",
        github: "https://github.com/OnCloud125252/Discord-Bot-Template",
        status: "done",
      },
    ] satisfies Project[],
  },

  blog: {
    title: "My Blog",
    description: "A collection of tips, tricks, and tutorials",
    placeholder: "No posts found",
  },

  tags: {
    title: "Tags",
    description: "Topic I've written about",
  },

  about: {
    title: "About Me",
    description: "Who I am and what I work on",
    name: "Alex Liao",
    location: "Taiwan",
    aka: "OnCloud, 上雲",
    work: "Chief Technology Officer @ Lazco",
    education: "Electrical Engineering @ Tamkang University",
    detail: [
      "Greetings 👋",
      "I'm Alex, a platform and full-stack engineer. I work on cloud infrastructure, containerized deployment, and platform reliability. Right now I lead technology at Lazco, a Taiwan cloud provider that runs its own network (AS131630) and its own cloud platform, Lazco Cloud.",
      "This is my second time as Lazco's CTO. In the first, from 2022 to 2026, I built Lazco Cloud end to end: the backend, the usage metering and billing engine, and the physical infrastructure across two server rooms. Between the two, I was a platform engineer intern at Zeabur, a cloud PaaS, where I worked on database backup/restore and multi-cloud server provisioning with Go and Kubernetes. I also co-founded PickTrip, an AI travel-planning startup that reached the top 5% of a Y Combinator batch.",
      "I like tracing problems from user reports down to root cause, then turning the fix into docs, rules, and automation so it doesn't happen twice. Lately that means tools for coding agents: open-source extensions for the pi coding agent, plus the skills and rules I use every day.",
      "I also teach: backend courses at NTU's iOS app development club, programming and security communities at Mingdao High School, and AI courses at hackathon camps. Sharing what I learn is a big part of why this blog exists.",
    ],
    experience: [
      {
        company: "Lazco",
        role: "Chief Technology Officer",
        period: "Jul 2026 – Present",
        summary:
          "Lead technology for Lazco Cloud and Lazco's network (AS131630). Run the platform on Kubernetes, and ship the Lazco Cloud CLI and MCP server so customers and AI agents can manage their cloud resources from a terminal.",
      },
      {
        company: "Zeabur",
        role: "Platform Engineer Intern",
        period: "Apr 2026 – Jun 2026",
        summary:
          "Database backup/restore and volume clone features, multi-cloud server provisioning with cloud-init, and security response on a cloud PaaS. Go, Kubernetes, GitOps.",
      },
      {
        company: "Lazco",
        role: "Chief Technology Officer",
        period: "Nov 2022 – Mar 2026",
        summary:
          "Led technology in Lazco's early years, from the first VPS tooling to internal products. Built Lazco Cloud, a VPS rental platform: backend and billing engine, Proxmox VE virtualization, and physical infrastructure across two server rooms with 99.8%+ SLA.",
      },
      {
        company: "PickTrip",
        role: "Co-founder & CTO",
        period: "May 2024 – Aug 2025",
        summary:
          "AI travel-planning startup, top 5% of a Y Combinator batch. Built the AI planning backend, itinerary optimization algorithms, data pipeline, and AWS deployment.",
      },
      {
        company: "Mingdao SIG 2.0",
        role: "Technical Director & Full-stack Engineer",
        period: "2023 – 2025",
        summary:
          "Campus community platform serving 1,000+ students and teachers. TypeScript + Express + MongoDB backend with a two-node HA deployment that held 100% uptime for 6 months.",
      },
      {
        company: "Freelance",
        role: "Full-stack Engineer",
        period: "Jan 2022 – May 2024",
        summary:
          "Websites and systems with React, Next.js, Express, and MongoDB. Deployment and performance troubleshooting, plus a modular Discord bot template.",
      },
    ],
    avatar: {
      url: "/avatar.jpg",
      fallback: "Alex Liao",
    },
  },
};

export type SiteConfig = typeof siteConfig;
