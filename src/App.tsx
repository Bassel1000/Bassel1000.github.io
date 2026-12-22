import { useEffect, useState } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { registerWebMcpTools } from "@/agent/webmcp";
import { AgentInterfaceModal } from "@/components/AgentInterfaceModal";
import { Nav } from "@/sections/Nav";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Phoenix } from "@/sections/Phoenix";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Credentials } from "@/sections/Credentials";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

function AppContent() {
  const [agentModalOpen, setAgentModalOpen] = useState(false);

  useEffect(() => {
    registerWebMcpTools();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f2f2ee] dark:bg-[#0b0d11] text-[#141517] dark:text-[#efece6] antialiased overflow-x-clip">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <Nav />
      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Phoenix />
        <Projects />
        <Experience />
        <Credentials />
        <Contact />
      </main>
      <Footer onOpenAgentInterface={() => setAgentModalOpen(true)} />
      <AgentInterfaceModal
        open={agentModalOpen}
        onClose={() => setAgentModalOpen(false)}
      />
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
