import { useEffect, useMemo, useState } from "react";
import { Bot, Check, Copy, ExternalLink, Play, Terminal, X } from "lucide-react";
import {
  AGENT_TOOL_SCHEMAS,
  SITE_ORIGIN,
  buildLlmsFullTxt,
  buildPortfolioJson,
} from "@/agent/schema";
import { executeAgentTool, getWebMcpStatus } from "@/agent/webmcp";

interface AgentInterfaceModalProps {
  open: boolean;
  onClose: () => void;
}

type Tab = "tools" | "endpoints" | "raw";
type RawFormat = "markdown" | "json";

const ENDPOINTS = [
  {
    label: "llms.txt",
    path: "/llms.txt",
    type: "text/plain",
    description: "Concise LLM-friendly profile and links",
  },
  {
    label: "llms-full.txt",
    path: "/llms-full.txt",
    type: "text/plain",
    description: "Complete portfolio knowledge base in Markdown",
  },
  {
    label: "api/portfolio.json",
    path: "/api/portfolio.json",
    type: "application/json",
    description: "Structured JSON data for programmatic agents",
  },
  {
    label: ".well-known/agent-card.json",
    path: "/.well-known/agent-card.json",
    type: "application/json",
    description: "A2A-style Agent Card & WebMCP capability manifest",
  },
];

const SAMPLE_ARGS: Record<string, Record<string, unknown>> = {
  get_profile: {},
  search_projects: { category: "Hardware" },
  get_phoenix_robot: {},
  get_experience_and_skills: { section: "skills" },
  get_cv: { role: "AI" },
  get_contact_info: {},
  navigate_to_section: { section: "phoenix" },
};

export function AgentInterfaceModal({ open, onClose }: AgentInterfaceModalProps) {
  const [tab, setTab] = useState<Tab>("tools");
  const [rawFormat, setRawFormat] = useState<RawFormat>("markdown");
  const [activeTool, setActiveTool] = useState<string>("get_profile");
  const [toolOutput, setToolOutput] = useState<string>("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const webMcp = getWebMcpStatus();

  const rawContent = useMemo(() => {
    if (!open) return "";
    return rawFormat === "markdown"
      ? buildLlmsFullTxt()
      : JSON.stringify(buildPortfolioJson(), null, 2);
  }, [open, rawFormat]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && !toolOutput) {
      const res = executeAgentTool("get_profile", {});
      setToolOutput(res.content[0]?.text ?? "");
    }
  }, [open, toolOutput]);

  if (!open) return null;

  const handleRunTool = (name: string) => {
    setActiveTool(name);
    const args = SAMPLE_ARGS[name] ?? {};
    const res = executeAgentTool(name, args);
    setToolOutput(res.content[0]?.text ?? "");
    if (name === "navigate_to_section") {
      onClose();
    }
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agent-interface-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[86vh] flex flex-col rounded-2xl border border-black/15 dark:border-white/15 bg-[#f2f2ee] dark:bg-[#0e1118] text-[#141517] dark:text-[#efece6] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/10 dark:border-white/10 bg-[#eaeae3] dark:bg-[#151922] text-[#1b3b6f] dark:text-[#c9a04f]">
              <Bot size={18} aria-hidden="true" />
            </div>
            <div>
              <h2
                id="agent-interface-title"
                className="font-display text-base sm:text-lg font-bold tracking-tight"
              >
                Agent-Native Interface
              </h2>
              <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-[#5a5d64] dark:text-[#8e95a2] font-mono2">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      webMcp.supported ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                  {webMcp.supported
                    ? `WebMCP active (${webMcp.registeredCount} tools)`
                    : `WebMCP ready (${AGENT_TOOL_SCHEMAS.length} tools · fallback active)`}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Agent Interface"
            className="p-2 rounded-lg border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 px-5 sm:px-6 pt-3 border-b border-black/10 dark:border-white/10 text-xs font-mono2">
          {[
            { id: "tools" as const, label: `WebMCP Tools (${AGENT_TOOL_SCHEMAS.length})` },
            { id: "endpoints" as const, label: `Static Endpoints (${ENDPOINTS.length})` },
            { id: "raw" as const, label: "Agent View (MD / JSON)" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-2 border-b-2 transition-colors ${
                tab === item.id
                  ? "border-[#1b3b6f] dark:border-[#c9a04f] text-[#141517] dark:text-[#efece6] font-medium"
                  : "border-transparent text-[#5a5d64] dark:text-[#8e95a2] hover:text-[#141517] dark:hover:text-[#efece6]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {tab === "tools" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-5 space-y-2">
                {AGENT_TOOL_SCHEMAS.map((tool) => {
                  const selected = activeTool === tool.name;
                  return (
                    <div
                      key={tool.name}
                      className={`p-3 rounded-xl border transition-colors ${
                        selected
                          ? "border-[#1b3b6f] dark:border-[#c9a04f] bg-[#eaeae3] dark:bg-[#151922]"
                          : "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <code className="font-mono2 text-xs font-semibold text-[#1b3b6f] dark:text-[#c9a04f]">
                          {tool.name}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleRunTool(tool.name)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono2 bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] hover:bg-[#1b3b6f] dark:hover:bg-[#c9a04f] transition-colors"
                        >
                          <Play size={10} aria-hidden="true" />
                          <span>Run</span>
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5a5d64] dark:text-[#9aa1ae]">
                        {tool.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-7 flex flex-col rounded-xl border border-black/10 dark:border-white/10 bg-[#141517] text-[#efece6] overflow-hidden min-h-[300px]">
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 text-[11px] font-mono2 text-[#9aa1ae]">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal size={12} aria-hidden="true" />
                    <span>
                      {activeTool}({JSON.stringify(SAMPLE_ARGS[activeTool] ?? {})})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("tool-output", toolOutput)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded hover:bg-white/10 text-[#efece6]"
                  >
                    {copiedKey === "tool-output" ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedKey === "tool-output" ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <pre className="flex-1 p-3.5 text-xs font-mono2 overflow-auto max-h-[420px] leading-relaxed">
                  {toolOutput}
                </pre>
              </div>
            </div>
          )}

          {tab === "endpoints" && (
            <div className="space-y-3">
              <p className="text-xs leading-relaxed text-[#5a5d64] dark:text-[#9aa1ae]">
                These static files are auto-generated at build time from the same portfolio data
                source and served directly on GitHub Pages for external AI agents, crawlers, and
                CLI tools.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ENDPOINTS.map((ep) => {
                  const fullUrl = `${SITE_ORIGIN}${ep.path}`;
                  return (
                    <div
                      key={ep.path}
                      className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/[0.02] flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <code className="font-mono2 text-xs font-semibold text-[#1b3b6f] dark:text-[#c9a04f]">
                            {ep.path}
                          </code>
                          <span className="font-mono2 text-[10px] px-2 py-0.5 rounded bg-black/5 dark:bg-white/10 text-[#5a5d64] dark:text-[#9aa1ae]">
                            {ep.type}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#5a5d64] dark:text-[#9aa1ae]">
                          {ep.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={ep.path}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-black/15 dark:border-white/15 text-xs font-mono2 hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] transition-colors"
                        >
                          <span>Open</span>
                          <ExternalLink size={11} aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(ep.path, fullUrl)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-black/15 dark:border-white/15 text-xs font-mono2 hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] transition-colors"
                        >
                          {copiedKey === ep.path ? <Check size={11} /> : <Copy size={11} />}
                          <span>{copiedKey === ep.path ? "Copied URL" : "Copy URL"}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "raw" && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex rounded-lg border border-black/15 dark:border-white/15 p-0.5 text-xs font-mono2">
                  <button
                    type="button"
                    onClick={() => setRawFormat("markdown")}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      rawFormat === "markdown"
                        ? "bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11]"
                        : "text-[#5a5d64] dark:text-[#9aa1ae]"
                    }`}
                  >
                    llms-full.txt (Markdown)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRawFormat("json")}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      rawFormat === "json"
                        ? "bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11]"
                        : "text-[#5a5d64] dark:text-[#9aa1ae]"
                    }`}
                  >
                    portfolio.json
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy("raw-view", rawContent)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/15 dark:border-white/15 text-xs font-mono2 hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] transition-colors"
                >
                  {copiedKey === "raw-view" ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedKey === "raw-view" ? "Copied" : "Copy all"}</span>
                </button>
              </div>

              <pre className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-[#141517] text-[#efece6] text-xs font-mono2 overflow-auto max-h-[420px] leading-relaxed whitespace-pre-wrap">
                {rawContent}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
