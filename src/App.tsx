import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeProvider } from "@/context/ThemeContext";
import { registerWebMcpTools } from "@/agent/webmcp";
import { projects, type ProjectSlug } from "@/data/content";
import { Nav } from "@/sections/Nav";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { PhoenixPortal } from "@/sections/PhoenixPortal";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Credentials } from "@/sections/Credentials";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import phoenixFireImg from "@/assets/phoenix_logo_fire.svg";

// Code-split heavy views and modals so initial page load stays fast
const Phoenix = lazy(() =>
  import("@/sections/Phoenix").then((m) => ({ default: m.Phoenix }))
);
const ProjectDetailPage = lazy(() =>
  import("@/sections/ProjectDetailPage").then((m) => ({ default: m.ProjectDetailPage }))
);
const AgentInterfaceModal = lazy(() =>
  import("@/components/AgentInterfaceModal").then((m) => ({ default: m.AgentInterfaceModal }))
);
const LabCommandModal = lazy(() =>
  import("@/components/LabCommandModal").then((m) => ({ default: m.LabCommandModal }))
);

type ActiveView =
  | { kind: "home" }
  | { kind: "phoenix" }
  | { kind: "project"; slug: ProjectSlug };

function getInitialView(): ActiveView {
  if (typeof window === "undefined") return { kind: "home" };
  const params = new URLSearchParams(window.location.search);
  if (params.get("tab") === "phoenix") return { kind: "phoenix" };
  const proj = params.get("project");
  if (proj && projects.some((p) => p.slug === proj)) {
    return { kind: "project", slug: proj as ProjectSlug };
  }
  return { kind: "home" };
}

function ViewFallback() {
  return (
    <div className="min-h-screen bg-[#fafaf9] dark:bg-[#09090b] flex items-center justify-center">
      <div className="font-mono2 text-xs text-[#71717a] animate-pulse">Loading...</div>
    </div>
  );
}

function AppContent() {
  const [agentModalOpen, setAgentModalOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [view, setView] = useState<ActiveView>(getInitialView);
  const [phoenixTransition, setPhoenixTransition] = useState<"to-phoenix" | "to-home" | null>(null);

  useEffect(() => {
    registerWebMcpTools();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setConsoleOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setView(getInitialView());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const launchPhoenixTab = useCallback(() => {
    if (phoenixTransition || view.kind === "phoenix") return;
    setPhoenixTransition("to-phoenix");

    window.setTimeout(() => {
      const url = new URL(window.location.href);
      url.searchParams.delete("project");
      url.searchParams.set("tab", "phoenix");
      url.hash = "";
      window.history.pushState({ kind: "phoenix" }, "", url.toString());
      setView({ kind: "phoenix" });
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 340);

    window.setTimeout(() => {
      setPhoenixTransition(null);
    }, 760);
  }, [view.kind, phoenixTransition]);

  const openProjectTab = useCallback((slug: ProjectSlug) => {
    const url = new URL(window.location.href);
    url.searchParams.delete("tab");
    url.searchParams.set("project", slug);
    url.hash = "";
    window.history.pushState({ kind: "project", slug }, "", url.toString());
    setView({ kind: "project", slug });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const returnFromPhoenix = useCallback(() => {
    if (phoenixTransition || view.kind === "home") return;
    setPhoenixTransition("to-home");

    window.setTimeout(() => {
      const url = new URL(window.location.href);
      url.searchParams.delete("tab");
      url.searchParams.delete("project");
      window.history.pushState({ kind: "home" }, "", url.pathname + url.search);
      setView({ kind: "home" });
      window.setTimeout(() => {
        document.getElementById("phoenix")?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
      }, 40);
    }, 260);

    window.setTimeout(() => {
      setPhoenixTransition(null);
    }, 620);
  }, [view.kind, phoenixTransition]);

  const returnFromProject = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("tab");
    url.searchParams.delete("project");
    window.history.pushState({ kind: "home" }, "", url.pathname + url.search);
    setView({ kind: "home" });
    window.setTimeout(() => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    }, 40);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#fafaf9] dark:bg-[#09090b] text-[#09090b] dark:text-[#fafafa] antialiased overflow-x-clip">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <AnimatePresence mode="wait">
        {view.kind === "phoenix" ? (
          <motion.div
            key="phoenix-tab"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<ViewFallback />}>
              <Phoenix
                onBack={returnFromPhoenix}
                onOpenConsole={() => setConsoleOpen(true)}
              />
            </Suspense>
          </motion.div>
        ) : view.kind === "project" ? (
          <motion.div
            key={`project-${view.slug}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<ViewFallback />}>
              <ProjectDetailPage
                slug={view.slug}
                onBack={returnFromProject}
                onSelectProject={openProjectTab}
                onOpenConsole={() => setConsoleOpen(true)}
              />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div
            key="home-tab"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <Nav onOpenConsole={() => setConsoleOpen(true)} />
            <main id="main-content" className="relative z-10">
              <Hero onOpenConsole={() => setConsoleOpen(true)} />
              <About />
              <PhoenixPortal onLaunch={launchPhoenixTab} />
              <Projects onSelectProject={openProjectTab} />
              <Experience />
              <Credentials />
              <Contact />
            </main>
            <Footer onOpenAgentInterface={() => setAgentModalOpen(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Phoenix Ignition Transition Overlay */}
      <AnimatePresence>
        {phoenixTransition && (
          <motion.div
            key={phoenixTransition}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center bg-[#06080c]"
          >
            <motion.div
              initial={{ scale: 0.2, opacity: 0.95 }}
              animate={{ scale: 4.2, opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-64 h-64 rounded-full border-2 border-[#f05a28]"
              style={{
                boxShadow:
                  "0 0 80px rgba(240, 90, 40, 0.75), inset 0 0 60px rgba(229, 169, 60, 0.55)",
              }}
            />
            <motion.div
              initial={{ scale: 0.4, opacity: 0.85 }}
              animate={{ scale: 2.8, opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="absolute w-96 h-96 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(251,191,36,0.55) 0%, rgba(240,90,40,0.35) 45%, transparent 72%)",
              }}
            />
            <motion.div
              initial={{ scale: 0.75, opacity: 0, rotate: -6 }}
              animate={{
                scale: phoenixTransition === "to-phoenix" ? [0.85, 1.25, 1.6] : [1.1, 0.85],
                opacity: [0, 1, 0],
                rotate: 0,
              }}
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center gap-3"
            >
              <img
                src={phoenixFireImg}
                alt=""
                aria-hidden="true"
                className="w-36 h-36 sm:w-44 sm:h-44 object-contain drop-shadow-[0_0_40px_rgba(240,90,40,0.95)]"
              />
              <span className="font-mono2 text-xs tracking-[0.28em] text-[#f4cb77]">
                {phoenixTransition === "to-phoenix" ? "IGNITING MISSION CONTROL" : "RETURNING TO LAB"}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {agentModalOpen && (
        <Suspense fallback={null}>
          <AgentInterfaceModal
            open={agentModalOpen}
            onClose={() => setAgentModalOpen(false)}
          />
        </Suspense>
      )}
      {consoleOpen && (
        <Suspense fallback={null}>
          <LabCommandModal
            open={consoleOpen}
            onClose={() => setConsoleOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
