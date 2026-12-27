import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal, X, CornerDownLeft, ArrowUpRight, Download } from "lucide-react";
import { cv, emails, links, phoenix, projects, skillGroups } from "@/data/content";

interface LabCommandModalProps {
  open: boolean;
  onClose: () => void;
}

type LogEntry = {
  id: number;
  command: string;
  lines: string[];
  action?: { label: string; href: string; external?: boolean; download?: string };
};

const QUICK_COMMANDS = [
  "whoami",
  "phoenix",
  "kyber",
  "projects",
  "stack",
  "cv",
  "contact",
];

const INITIAL_LOGS: LogEntry[] = [
  {
    id: 0,
    command: "status --lab",
    lines: [
      "BASSEL ELBAHNASY // ENGINEERING LAB CONSOLE v2.6",
      "Location: Giza, Egypt (30.0131 N, 31.2089 E) | KSIU Class of 2026",
      "Type 'help' or select a quick command below to inspect systems or jump to a section.",
    ],
  },
];

export function LabCommandModal({ open, onClose }: LabCommandModalProps) {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const jumpTo = (id: string) => {
    onClose();
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    if (lower === "clear") {
      setLogs(INITIAL_LOGS);
      setInput("");
      return;
    }

    if (lower === "exit" || lower === "close") {
      setInput("");
      onClose();
      return;
    }

    let lines: string[] = [];
    let action: LogEntry["action"] | undefined;

    if (lower === "help") {
      lines = [
        "Available commands:",
        "  whoami        — Engineer profile, GPA, and focus areas",
        "  phoenix       — Autonomous ROS 2 fire-fighting robot telemetry",
        "  kyber         — FPGA Post-Quantum CRYSTALS-Kyber Verilog specs",
        "  projects      — List featured hardware, ML, and systems repos",
        "  stack         — Core languages, robotics, and cloud tools",
        "  cv            — Download Computer Engineer flagship resume (PDF)",
        "  contact       — Direct email and verified engineering profiles",
        "  goto <sec>    — Jump to: about | phoenix | projects | experience | credentials | contact",
        "  clear         — Reset console output",
      ];
    } else if (lower === "whoami") {
      lines = [
        "Bassel Elbahnasy — Computer Engineer (Cyber Security Track)",
        "University: King Salman International University (Class of 2026, GPA 3.513/4.0)",
        "Honors: 8th Place Egypt AI & IoT Challenge 2026 | ICPC Finalist | Kaggle Bronze Medalist",
        "Tracks: Autonomous Robotics (ROS 2), FPGA PQC (Verilog), Production Data & ML Systems",
      ];
      action = { label: "Jump to About Dossier", href: "#about" };
    } else if (lower === "phoenix") {
      lines = [
        `System: ${phoenix.title}`,
        "Architecture: 3-Node Distributed Edge (Raspberry Pi 4 + Overhead Vision + Web HUD)",
        "Navigation: ROS 2 + Nav2 + SLAM Toolbox + rf2o Planar Laser Odometry (0.00% wheel slip)",
        "Suppression: 0.30m thermal standoff lock, 2-DOF pan-tilt gimbal, 24V safety-interlocked pump",
        "Perception: PyTorch flame CNN + Keras casualty detection (94%+) + ArUco PnP 3D projection",
      ];
      action = { label: "Inspect Phoenix Mission Control", href: "#phoenix" };
    } else if (lower === "kyber") {
      lines = [
        "Module: CRYSTALS-Kyber NTT Hardware Accelerator (NIST ML-KEM)",
        "HDL: Synthesizable Verilog RTL, verified in ModelSim",
        "Architecture: Cooley-Tukey butterfly ALU (mod q = 3329), Dual-Port RAM, FSM controller",
        "Companion Software: Ankhvault (Rust + Tauri 2.0, ML-KEM-768 + ML-DSA-65 + ChaCha20)",
      ];
      action = { label: "Open Hardware Lab Bench", href: "#projects" };
    } else if (lower === "projects") {
      lines = projects.map(
        (p, idx) =>
          `  0${idx + 1}  ${p.name} [${p.language}]${p.highlight ? ` — ${p.highlight}` : ""}`
      );
      action = { label: "Jump to Projects", href: "#projects" };
    } else if (lower === "stack") {
      lines = skillGroups.map(
        (g) => `  ${g.title}: ${g.skills.slice(0, 6).join(", ")}`
      );
    } else if (lower === "cv" || lower === "resume") {
      lines = [
        `File: ${cv.fileName}`,
        `Meta: ${cv.detail}`,
        "6 additional role-tailored CVs available in the Contact station.",
      ];
      action = { label: "Download Flagship CV", href: cv.href, download: cv.fileName };
    } else if (lower === "contact") {
      lines = [
        `Primary Email: ${emails[0].address}`,
        `GitHub:        ${links.github}`,
        `LinkedIn:      ${links.linkedin}`,
        `Kaggle:        ${links.kaggle}`,
        `Upwork:        ${links.upwork}`,
      ];
      action = { label: "Open Comms Station", href: "#contact" };
    } else if (lower.startsWith("goto ")) {
      const target = lower.replace("goto ", "").trim();
      const valid = ["about", "phoenix", "projects", "experience", "credentials", "contact"];
      if (valid.includes(target)) {
        setInput("");
        jumpTo(target);
        return;
      }
      lines = [`Unknown section '${target}'. Valid targets: ${valid.join(", ")}`];
    } else {
      lines = [
        `Command not found: '${cmd}'. Type 'help' to see available lab commands.`,
      ];
    }

    setLogs((prev) => [...prev, { id: Date.now() + Math.random(), command: cmd, lines, action }]);
    setInput("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Engineering Lab Command Console"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e: MouseEvent) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-xl border border-white/15 bg-[#0a0d13] text-[#f1efe9] shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Header Bar */}
            <div className="px-4 py-3 border-b border-white/10 bg-[#0e131c] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Terminal size={15} className="text-[#e5a93c]" aria-hidden="true" />
                <span className="font-mono2 text-xs font-medium text-[#f1efe9]">
                  bassel@giza-lab:~
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#22d3ee]/10 border border-[#22d3ee]/25 font-mono2 text-[10px] text-[#22d3ee]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] animate-pulse" />
                  ONLINE
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal console"
                className="p-1.5 rounded-md text-[#949dae] hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2.5 border-b border-white/10 bg-[#0c1018] flex items-center gap-1.5 overflow-x-auto">
              <span className="font-mono2 text-[10px] text-[#6d7789] mr-1 shrink-0">
                Quick run:
              </span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="px-2.5 py-1 rounded bg-white/[0.05] border border-white/10 font-mono2 text-[11px] text-[#c7cdd8] hover:border-[#e5a93c]/60 hover:text-[#e5a93c] transition-colors shrink-0"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Output Scrollback */}
            <div
              ref={scrollRef}
              className="p-4 h-72 sm:h-80 overflow-y-auto space-y-4 font-mono2 text-xs leading-relaxed"
            >
              {logs.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[#e5a93c]">
                    <span className="text-[#22d3ee]">$</span>
                    <span>{entry.command}</span>
                  </div>
                  <div className="pl-4 space-y-1 text-[#c7cdd8]">
                    {entry.lines.map((line, i) => (
                      <p key={i} className="whitespace-pre-wrap break-words">
                        {line}
                      </p>
                    ))}
                    {entry.action && (
                      <div className="pt-2">
                        {entry.action.download ? (
                          <a
                            href={entry.action.href}
                            download={entry.action.download}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#e5a93c] text-[#07090d] font-sans text-xs font-semibold hover:bg-[#f0b955] transition-colors"
                          >
                            <Download size={13} aria-hidden="true" />
                            <span>{entry.action.label}</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => jumpTo(entry.action!.href.replace("#", ""))}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 border border-white/15 text-[#f1efe9] font-sans text-xs font-medium hover:border-[#e5a93c] hover:text-[#e5a93c] transition-colors"
                          >
                            <span>{entry.action.label}</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Prompt */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="px-4 py-3 border-t border-white/10 bg-[#0e131c] flex items-center gap-2.5"
            >
              <span className="font-mono2 text-xs text-[#22d3ee]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (try 'phoenix', 'kyber', 'help')..."
                className="flex-1 bg-transparent font-mono2 text-xs text-[#f1efe9] placeholder:text-[#646e80] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/[0.06] border border-white/10 font-mono2 text-[10px] text-[#949dae] hover:text-white hover:border-white/25 transition-colors"
              >
                <span>Run</span>
                <CornerDownLeft size={11} aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
