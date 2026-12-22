import {
  certifications,
  competitions,
  cv,
  education,
  emails,
  experience,
  links,
  moreProjects,
  phoenix,
  projects,
  roleCvs,
  skillGroups,
  specializations,
  training,
} from "../data/content";

export const SITE_ORIGIN = "https://bassel1000.github.io";

export interface AgentToolSchema {
  name: string;
  description: string;
  readOnly: boolean;
  inputSchema: {
    type: "object";
    properties: Record<
      string,
      {
        type: string;
        description: string;
        enum?: string[];
      }
    >;
    required?: string[];
  };
}

export const AGENT_TOOL_SCHEMAS: AgentToolSchema[] = [
  {
    name: "get_profile",
    description:
      "Return Bassel Elbahnasy's core identity, bio, education, location, and verified social/profile URLs.",
    readOnly: true,
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "search_projects",
    description:
      "Search and filter Bassel Elbahnasy's engineering projects by keyword, category, or programming language.",
    readOnly: true,
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Optional free-text keyword to match against project name, tagline, description, or tags.",
        },
        category: {
          type: "string",
          description: "Optional project category filter.",
          enum: ["Machine Learning", "Hardware", "Data Engineering", "Systems", "Software"],
        },
        language: {
          type: "string",
          description: "Optional programming language filter (e.g., Rust, Verilog, Python, C++).",
        },
      },
    },
  },
  {
    name: "get_phoenix_robot",
    description:
      "Return full technical specifications, distributed 3-node architecture, telemetry stats, stack, and 6-step mission pipeline for the Phoenix Autonomous Fire-Fighting Robot.",
    readOnly: true,
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_experience_and_skills",
    description:
      "Return work experience, skill groups, specializations, certifications, technical training, and competitions.",
    readOnly: true,
    inputSchema: {
      type: "object",
      properties: {
        section: {
          type: "string",
          description: "Optional subset to return. Omit for all sections.",
          enum: ["all", "experience", "skills", "certifications", "specializations", "training"],
        },
      },
    },
  },
  {
    name: "get_cv",
    description:
      "Return downloadable PDF resume/CV URLs, optionally filtered by target engineering role.",
    readOnly: true,
    inputSchema: {
      type: "object",
      properties: {
        role: {
          type: "string",
          description: "Optional role keyword (e.g., 'AI', 'Data Scientist', 'Robotics', 'Cybersecurity', 'Computer Engineer').",
        },
      },
    },
  },
  {
    name: "get_contact_info",
    description:
      "Return Bassel Elbahnasy's primary and alternate email addresses, Upwork hiring link, and social profiles.",
    readOnly: true,
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "navigate_to_section",
    description:
      "Scroll the human visitor's browser viewport smoothly to a specific section of the portfolio.",
    readOnly: false,
    inputSchema: {
      type: "object",
      properties: {
        section: {
          type: "string",
          description: "Target section ID on the page.",
          enum: ["top", "about", "phoenix", "projects", "experience", "credentials", "contact"],
        },
      },
      required: ["section"],
    },
  },
];

function absUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPortfolioJson() {
  return {
    schemaVersion: "1.0.0",
    generatedAt: new Date().toISOString(),
    siteUrl: `${SITE_ORIGIN}/`,
    endpoints: {
      humanUi: `${SITE_ORIGIN}/`,
      llmsTxt: `${SITE_ORIGIN}/llms.txt`,
      llmsFullTxt: `${SITE_ORIGIN}/llms-full.txt`,
      portfolioJson: `${SITE_ORIGIN}/api/portfolio.json`,
      agentCard: `${SITE_ORIGIN}/.well-known/agent-card.json`,
      sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    },
    profile: {
      name: "Bassel Elbahnasy",
      alternateNames: [
        "Bassel Ashraf Elbahnasy",
        "Bassel Ashraf",
        "Bassel El-Bahnasy",
        "Bassel1000",
      ],
      headline:
        "Computer Engineer specializing in Artificial Intelligence, Data Science, Data Engineering, Robotics (ROS 2), Post-Quantum Cryptography, and Cybersecurity",
      location: education.location,
      education,
      links,
      emails,
      competitions,
    },
    cvs: {
      flagship: {
        role: "Computer Engineer (Full Overview)",
        url: absUrl(cv.href),
        fileName: cv.fileName,
        detail: cv.detail,
      },
      byRole: roleCvs.map((item) => ({
        role: item.role,
        url: absUrl(item.href),
        fileName: item.fileName,
      })),
    },
    flagshipProject: {
      ...phoenix,
      videoUrl: absUrl(phoenix.videoSrc),
      posterUrl: absUrl(phoenix.videoPoster),
    },
    projects,
    moreProjects,
    experience,
    skillGroups,
    specializations,
    certifications,
    training,
    agentInterface: {
      webmcp: {
        supported: true,
        transport: "navigator.modelContext",
        tools: AGENT_TOOL_SCHEMAS,
      },
    },
  };
}

export function buildAgentCardJson() {
  return {
    name: "Bassel Elbahnasy Portfolio Agent Interface",
    description:
      "Read-only structured knowledge and browser-native WebMCP tool interface for Bassel Elbahnasy's Computer Engineering portfolio (AI, Data Science, Robotics/ROS 2, Post-Quantum Cryptography, and Cybersecurity).",
    url: `${SITE_ORIGIN}/`,
    version: "1.0.0",
    provider: {
      organization: "Bassel Elbahnasy",
      url: `${SITE_ORIGIN}/`,
    },
    capabilities: {
      streaming: false,
      pushNotifications: false,
      stateTransitionHistory: false,
      webmcp: true,
      staticJsonApi: true,
      llmsTxt: true,
    },
    defaultInputModes: ["application/json", "text/plain"],
    defaultOutputModes: ["application/json", "text/markdown"],
    documentationUrl: `${SITE_ORIGIN}/llms-full.txt`,
    endpoints: {
      llmsTxt: `${SITE_ORIGIN}/llms.txt`,
      llmsFullTxt: `${SITE_ORIGIN}/llms-full.txt`,
      portfolioJson: `${SITE_ORIGIN}/api/portfolio.json`,
    },
    skills: AGENT_TOOL_SCHEMAS.map((tool) => ({
      id: tool.name,
      name: tool.name,
      description: tool.description,
      readOnly: tool.readOnly,
      inputSchema: tool.inputSchema,
    })),
  };
}

export function buildLlmsFullTxt(): string {
  const lines: string[] = [
    "# Bassel Elbahnasy — Full Machine-Readable Portfolio",
    "",
    "> Official comprehensive profile of Bassel Elbahnasy (Bassel Ashraf Elbahnasy / Bassel1000) — Computer Engineer specializing in Artificial Intelligence, Data Science, Data Engineering, Robotics (ROS 2), Post-Quantum Cryptography, and Cybersecurity.",
    "",
    `- Website: ${SITE_ORIGIN}/`,
    `- Concise LLM Profile: ${SITE_ORIGIN}/llms.txt`,
    `- Structured JSON API: ${SITE_ORIGIN}/api/portfolio.json`,
    `- Agent Card: ${SITE_ORIGIN}/.well-known/agent-card.json`,
    `- WebMCP Browser Tools: Registered automatically via \`navigator.modelContext\` when visiting ${SITE_ORIGIN}/`,
    "",
    "## Identity & Contact",
    "",
    `- Name: Bassel Elbahnasy`,
    `- Location: ${education.location}`,
    `- Education: ${education.degree} — ${education.school} (${education.detail})`,
    `- Primary Email: ${emails[0].address}`,
    `- Alternate Emails: ${emails.slice(1).map((e) => e.address).join(", ")}`,
    `- GitHub: ${links.github}`,
    `- LinkedIn: ${links.linkedin}`,
    `- Kaggle: ${links.kaggle}`,
    `- Credly: ${links.credly}`,
    `- Upwork: ${links.upwork}`,
    `- Competitions: ${competitions.join("; ")}`,
    "",
    "## Flagship Project: Phoenix Autonomous Fire-Fighting Robot",
    "",
    `- Title: ${phoenix.title}`,
    `- Context: ${phoenix.subtitle}`,
    `- Repository: ${phoenix.repo}`,
    `- Overview: ${phoenix.description}`,
    "",
    "### Key Metrics",
    ...phoenix.stats.map((s) => `- **${s.value}** — ${s.label}`),
    "",
    "### Architecture Highlights",
    ...phoenix.highlights.map((h) => `- **${h.title}**: ${h.text}`),
    "",
    "### Autonomous Mission Pipeline",
    ...phoenix.mission.map((m) => `${m.step}. **${m.title}**: ${m.text}`),
    "",
    `### Tech Stack`,
    phoenix.stack.join(", "),
    "",
    "## Featured Projects",
    "",
    ...projects.flatMap((p) => [
      `### ${p.name} (${p.category} · ${p.language})`,
      `- Tagline: ${p.tagline}`,
      ...(p.highlight ? [`- Highlight: ${p.highlight}`] : []),
      `- Description: ${p.description}`,
      `- Tags: ${p.tags.join(", ")}`,
      `- Repository: ${p.repo}`,
      "",
    ]),
    "## Additional Repositories",
    "",
    ...moreProjects.map((m) => `- ${m.name}: ${m.repo}`),
    "",
    "## Work Experience",
    "",
    ...experience.flatMap((exp) => [
      `### ${exp.role} — ${exp.org} (${exp.period})`,
      ...exp.points.map((pt) => `- ${pt}`),
      "",
    ]),
    "## Core Skills",
    "",
    ...skillGroups.map((g) => `- **${g.title}**: ${g.skills.join(", ")}`),
    "",
    "## Specializations",
    "",
    ...specializations.map((s) => `- **${s.name}** (${s.issuer}): ${s.detail}`),
    "",
    "## Certifications",
    "",
    ...certifications.map((c) => `- **${c.name}** — ${c.issuer} (${c.date})`),
    "",
    "## Technical Training & Workshops",
    "",
    ...training.map((t) => `- **${t.name}**: ${t.detail}`),
    "",
    "## Downloadable CVs (PDF)",
    "",
    `- Computer Engineer (Full Overview): ${absUrl(cv.href)}`,
    ...roleCvs.map((r) => `- ${r.role}: ${absUrl(r.href)}`),
    "",
  ];

  return lines.join("\n");
}
