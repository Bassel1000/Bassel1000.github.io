import { ThemeProvider } from "@/context/ThemeContext";
import { Nav } from "@/sections/Nav";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Phoenix } from "@/sections/Phoenix";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Credentials } from "@/sections/Credentials";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { HieroglyphicSideRails } from "@/components/HieroglyphicSideRails";

function SectionDivider() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center gap-4 opacity-80">
      <div className="h-px flex-1 pharaoh-divider" />
      <span className="text-[10px] font-mono2 text-amber-600/70 dark:text-amber-400/60 tracking-widest">
        ◆
      </span>
      <div className="h-px flex-1 pharaoh-divider" />
    </div>
  );
}

function AppContent() {
  return (
    <div className="relative min-h-screen bg-[#f6f1e7] dark:bg-[#07080c] text-stone-900 dark:text-stone-200 antialiased transition-colors duration-300 overflow-x-hidden">
      {/* Subtle tactile film grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] bg-grain opacity-[0.03] dark:opacity-[0.04]"
      />
      <HieroglyphicSideRails />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Phoenix />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Credentials />
        <SectionDivider />
        <Contact />
      </main>
      <div className="relative z-20">
        <Footer />
      </div>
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
