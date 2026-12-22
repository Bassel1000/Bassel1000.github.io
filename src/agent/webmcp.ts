import {
  AGENT_TOOL_SCHEMAS,
  buildPortfolioJson,
  type AgentToolSchema,
} from "./schema";

export type AgentToolArgs = Record<string, unknown>;

export interface AgentToolResult {
  content: Array<{ type: "text"; text: string }>;
  structuredContent?: unknown;
}

function jsonResult(data: unknown): AgentToolResult {
  return {
    content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    structuredContent: data,
  };
}

export function executeAgentTool(name: string, rawArgs: AgentToolArgs = {}): AgentToolResult {
  const portfolio = buildPortfolioJson();
  const args = rawArgs ?? {};

  switch (name) {
    case "get_profile": {
      return jsonResult({
        ...portfolio.profile,
        endpoints: portfolio.endpoints,
      });
    }

    case "search_projects": {
      const query = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
      const category = typeof args.category === "string" ? args.category.trim().toLowerCase() : "";
      const language = typeof args.language === "string" ? args.language.trim().toLowerCase() : "";

      const matched = portfolio.projects.filter((p) => {
        if (category && p.category.toLowerCase() !== category) return false;
        if (language && !p.language.toLowerCase().includes(language)) return false;
        if (query) {
          const haystack = [p.name, p.tagline, p.description, p.category, p.language, ...p.tags]
            .join(" ")
            .toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      });

      const includePhoenix =
        !category &&
        !language &&
        (!query ||
          [
            portfolio.flagshipProject.name,
            portfolio.flagshipProject.title,
            portfolio.flagshipProject.description,
            ...portfolio.flagshipProject.stack,
          ]
            .join(" ")
            .toLowerCase()
            .includes(query));

      return jsonResult({
        filters: { query: query || null, category: category || null, language: language || null },
        count: matched.length + (includePhoenix ? 1 : 0),
        flagship: includePhoenix
          ? {
              name: portfolio.flagshipProject.name,
              title: portfolio.flagshipProject.title,
              repo: portfolio.flagshipProject.repo,
              description: portfolio.flagshipProject.description,
              stack: portfolio.flagshipProject.stack,
            }
          : null,
        projects: matched,
        moreProjects: !category && !language && !query ? portfolio.moreProjects : [],
      });
    }

    case "get_phoenix_robot": {
      return jsonResult(portfolio.flagshipProject);
    }

    case "get_experience_and_skills": {
      const section = typeof args.section === "string" ? args.section : "all";
      if (section === "experience") return jsonResult({ experience: portfolio.experience });
      if (section === "skills") return jsonResult({ skillGroups: portfolio.skillGroups });
      if (section === "certifications") return jsonResult({ certifications: portfolio.certifications });
      if (section === "specializations") return jsonResult({ specializations: portfolio.specializations });
      if (section === "training") return jsonResult({ training: portfolio.training });
      return jsonResult({
        experience: portfolio.experience,
        skillGroups: portfolio.skillGroups,
        specializations: portfolio.specializations,
        certifications: portfolio.certifications,
        training: portfolio.training,
        competitions: portfolio.profile.competitions,
      });
    }

    case "get_cv": {
      const role = typeof args.role === "string" ? args.role.trim().toLowerCase() : "";
      if (!role) {
        return jsonResult(portfolio.cvs);
      }
      const all = [portfolio.cvs.flagship, ...portfolio.cvs.byRole];
      const matches = all.filter((item) => item.role.toLowerCase().includes(role));
      return jsonResult({
        query: role,
        matches: matches.length > 0 ? matches : [portfolio.cvs.flagship],
        fallbackUsed: matches.length === 0,
      });
    }

    case "get_contact_info": {
      return jsonResult({
        emails: portfolio.profile.emails,
        links: portfolio.profile.links,
        location: portfolio.profile.location,
      });
    }

    case "navigate_to_section": {
      const section = typeof args.section === "string" ? args.section : "top";
      if (typeof window !== "undefined") {
        if (section === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const el = document.getElementById(section);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            return jsonResult({ navigated: false, error: `Section '${section}' not found.` });
          }
        }
      }
      return jsonResult({ navigated: true, section });
    }

    default:
      return jsonResult({ error: `Unknown tool: ${name}` });
  }
}

export interface WebMcpRegistrationStatus {
  supported: boolean;
  registeredCount: number;
  tools: AgentToolSchema[];
}

let registrationStatus: WebMcpRegistrationStatus = {
  supported: false,
  registeredCount: 0,
  tools: AGENT_TOOL_SCHEMAS,
};

let initialized = false;

export function getWebMcpStatus(): WebMcpRegistrationStatus {
  return registrationStatus;
}

export function registerWebMcpTools(): WebMcpRegistrationStatus {
  if (initialized || typeof window === "undefined") {
    return registrationStatus;
  }
  initialized = true;

  // Expose a clean global handle for debugging or custom agent scripts
  window.__BASSEL_AGENT__ = {
    version: "1.0.0",
    tools: AGENT_TOOL_SCHEMAS,
    execute: executeAgentTool,
    getPortfolio: buildPortfolioJson,
  };

  const modelContext = navigator.modelContext;
  if (!modelContext) {
    registrationStatus = {
      supported: false,
      registeredCount: 0,
      tools: AGENT_TOOL_SCHEMAS,
    };
    return registrationStatus;
  }

  let registeredCount = 0;

  try {
    if (typeof modelContext.registerTool === "function") {
      for (const schema of AGENT_TOOL_SCHEMAS) {
        modelContext.registerTool({
          name: schema.name,
          description: schema.description,
          inputSchema: schema.inputSchema,
          annotations: { readOnlyHint: schema.readOnly },
          execute: async (input: Record<string, unknown> = {}) => executeAgentTool(schema.name, input),
        });
        registeredCount += 1;
      }
    } else if (typeof modelContext.provideContext === "function") {
      modelContext.provideContext({
        tools: AGENT_TOOL_SCHEMAS.map((schema) => ({
          name: schema.name,
          description: schema.description,
          inputSchema: schema.inputSchema,
          annotations: { readOnlyHint: schema.readOnly },
          execute: async (input: Record<string, unknown> = {}) => executeAgentTool(schema.name, input),
        })),
      });
      registeredCount = AGENT_TOOL_SCHEMAS.length;
    }

    registrationStatus = {
      supported: true,
      registeredCount,
      tools: AGENT_TOOL_SCHEMAS,
    };
  } catch {
    registrationStatus = {
      supported: Boolean(modelContext),
      registeredCount,
      tools: AGENT_TOOL_SCHEMAS,
    };
  }

  return registrationStatus;
}
