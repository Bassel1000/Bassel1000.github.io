import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  GraduationCap,
  LayoutGrid,
  Linkedin,
  Search,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import { links } from "@/data/content";
import {
  universityExhibit,
  museumExhibits,
  museumWings,
  type MuseumExhibit,
  type MuseumWingId,
} from "@/data/museum";
import { CredlyIcon } from "@/components/BrandIcons";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { EgyptianMuseum3D } from "@/components/EgyptianMuseum3D";

const INITIAL_VISIBLE = 12;

export function Credentials() {
  const [viewMode, setViewMode] = useState<"3d" | "catalog">("3d");
  const [activeWing, setActiveWing] = useState<MuseumWingId>("all");
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [inspected, setInspected] = useState<MuseumExhibit | null>(null);

  const allExhibitsForLightbox = useMemo(
    () => [universityExhibit, ...museumExhibits],
    []
  );

  const filteredExhibits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return museumExhibits.filter((ex) => {
      if (activeWing !== "all" && ex.wing !== activeWing) return false;
      if (
        activeSkill &&
        !ex.skills.some((s) => s.toLowerCase() === activeSkill.toLowerCase())
      ) {
        return false;
      }
      if (q) {
        const hay = `${ex.title} ${ex.issuer} ${ex.date} ${ex.summary} ${ex.skills.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeWing, activeSkill, query]);

  const isFiltered = activeWing !== "all" || Boolean(activeSkill) || query.trim().length > 0;
  const visibleExhibits =
    isFiltered || showAll ? filteredExhibits : filteredExhibits.slice(0, INITIAL_VISIBLE);

  const totalUniqueSkills = useMemo(() => {
    const set = new Set<string>();
    allExhibitsForLightbox.forEach((e) => e.skills.forEach((s) => set.add(s)));
    return set.size;
  }, [allExhibitsForLightbox]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!inspected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInspected(null);
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const list =
          inspected.id === universityExhibit.id
            ? allExhibitsForLightbox
            : [universityExhibit, ...filteredExhibits];
        const idx = list.findIndex((item) => item.id === inspected.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === "ArrowRight"
            ? (idx + 1) % list.length
            : (idx - 1 + list.length) % list.length;
        setInspected(list[nextIdx]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspected, allExhibitsForLightbox, filteredExhibits]);

  const navigateLightbox = (dir: 1 | -1) => {
    if (!inspected) return;
    const list =
      inspected.id === universityExhibit.id
        ? allExhibitsForLightbox
        : [universityExhibit, ...filteredExhibits];
    const idx = list.findIndex((item) => item.id === inspected.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + list.length) % list.length;
    setInspected(list[nextIdx]);
  };

  const handleSelectSkill = (skill: string) => {
    setActiveSkill((prev) => (prev === skill ? null : skill));
    setActiveWing("all");
    setViewMode("catalog");
    setInspected(null);
  };

  return (
    <section id="credentials" className="relative py-24 sm:py-32">
      {/* Subtle overhead museum ambient lighting */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[64rem] h-[22rem] bg-gradient-to-b from-amber-500/10 via-amber-400/5 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Museum Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase mb-3">
              05 // Hall of Records · Credentials Museum
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
              The <span className="text-gradient">Credentials Museum</span>
            </h2>
            <p className="mt-4 text-stone-600 dark:text-stone-400 leading-relaxed">
              Every degree, internship, competition medal, and technical certification curated as an
              interactive exhibit — paired directly with the verified skills behind it. Click any
              artifact to inspect it up close, or click any skill to filter matching credentials.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="card-dark rounded-xl px-4 py-2.5 flex items-center gap-4 font-mono2 text-xs">
              <div>
                <div className="font-pharaoh text-lg font-bold text-amber-700 dark:text-amber-300 leading-none">
                  {allExhibitsForLightbox.length}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-stone-500 mt-1">
                  Exhibits
                </div>
              </div>
              <div className="w-px h-7 bg-amber-500/25" />
              <div>
                <div className="font-pharaoh text-lg font-bold text-amber-700 dark:text-amber-300 leading-none">
                  {totalUniqueSkills}+
                </div>
                <div className="text-[10px] uppercase tracking-wider text-stone-500 mt-1">
                  Verified Skills
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={links.credly}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono2 text-xs uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400 hover:text-orange-600 dark:hover:text-amber-300 transition-colors"
              >
                <CredlyIcon size={15} />
                <span>Credly</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono2 text-xs uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400 hover:text-orange-600 dark:hover:text-amber-300 transition-colors"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Museum Mode Switcher: 3D Egyptian Temple Walk vs Catalog Grid */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex p-1 rounded-xl card-dark border border-amber-500/30">
            <button
              type="button"
              onClick={() => setViewMode("3d")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono2 text-xs uppercase tracking-wider transition-all ${
                viewMode === "3d"
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-bold shadow"
                  : "text-stone-600 dark:text-stone-300 hover:text-amber-700 dark:hover:text-amber-300"
              }`}
            >
              <Compass size={14} /> 3D Temple Walk
            </button>
            <button
              type="button"
              onClick={() => setViewMode("catalog")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono2 text-xs uppercase tracking-wider transition-all ${
                viewMode === "catalog"
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-bold shadow"
                  : "text-stone-600 dark:text-stone-300 hover:text-amber-700 dark:hover:text-amber-300"
              }`}
            >
              <LayoutGrid size={14} /> Catalog & Skill Filter
            </button>
          </div>

          <span className="font-mono2 text-[11px] text-stone-500 dark:text-stone-400">
            {viewMode === "3d"
              ? "Walk the Ancient Egyptian temple hall · Click any wall frame to inspect"
              : "Search exhibits or click any skill badge to cross-reference credentials"}
          </span>
        </div>

        {/* ============================================================
            3D ANCIENT EGYPTIAN TEMPLE MUSEUM ENVIRONMENT
           ============================================================ */}
        {viewMode === "3d" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-6"
          >
            <EgyptianMuseum3D onInspect={setInspected} />
          </motion.div>
        )}

        {/* ============================================================
            CATALOG VIEW: MONUMENTAL PEDESTAL + WING GALLERY GRID
           ============================================================ */}
        {viewMode === "catalog" && (
          <>
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="mt-8"
        >
          <Tilt3DCard
            maxTilt={4}
            className="card-dark rounded-2xl p-5 sm:p-8 border border-amber-500/45 dark:border-amber-400/40 relative overflow-hidden"
          >
            {/* Golden museum spotlight beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-48 bg-gradient-to-b from-amber-400/20 to-transparent blur-3xl"
            />

            <div className="relative grid lg:grid-cols-[1.05fr_1.15fr] gap-8 items-center">
              {/* Framed University Certificate Glass Case */}
              <button
                type="button"
                onClick={() => setInspected(universityExhibit)}
                className="group relative rounded-xl overflow-hidden border border-amber-500/35 bg-stone-950/90 p-2.5 text-left shadow-2xl focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <div className="flex items-center justify-between px-1.5 pb-2 font-mono2 text-[10px] uppercase tracking-widest text-amber-300/85">
                  <span>{universityExhibit.catalogNo} // CORNERSTONE ARTIFACT</span>
                  <span className="inline-flex items-center gap-1 text-cyan-300">
                    <ZoomIn size={12} /> Inspect
                  </span>
                </div>
                <div className="relative rounded-lg overflow-hidden bg-stone-900 aspect-[4/3]">
                  <img
                    src={universityExhibit.image}
                    alt={universityExhibit.title}
                    className="w-full h-full object-contain bg-stone-950 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                    <span className="px-3 py-1 rounded-full bg-black/75 border border-amber-400/45 font-mono2 text-[11px] text-amber-200 uppercase tracking-wider">
                      Click to open full-resolution view
                    </span>
                  </div>
                </div>
              </button>

              {/* Engraved Curatorial Plaque */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-300 font-mono2 text-[11px] uppercase tracking-widest font-semibold">
                  <GraduationCap size={14} />
                  Monumental Centerpiece · Academic Degree
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50 leading-tight">
                  {universityExhibit.title}
                </h3>

                <p className="mt-2 text-sm sm:text-base font-medium text-stone-700 dark:text-stone-300">
                  {universityExhibit.issuer}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="font-mono2 text-xs px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-200 font-semibold">
                    {universityExhibit.distinction}
                  </span>
                  <span className="font-mono2 text-xs px-2.5 py-1 rounded-lg bg-stone-200/70 dark:bg-stone-900/80 border border-amber-500/20 text-stone-600 dark:text-stone-400">
                    {universityExhibit.date}
                  </span>
                </div>

                <p className="mt-4 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {universityExhibit.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-amber-500/20">
                  <div className="font-mono2 text-[10px] uppercase tracking-widest text-stone-500 dark:text-amber-400/75 mb-2.5">
                    Core Engineering Disciplines (Click to filter museum)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {universityExhibit.skills.map((skill) => {
                      const selected = activeSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleSelectSkill(skill)}
                          className={`font-mono2 text-[11px] px-2.5 py-1 rounded-lg border transition-all ${
                            selected
                              ? "bg-amber-500 text-stone-950 border-amber-400 font-semibold"
                              : "bg-stone-200/70 dark:bg-[#0e121b] border-amber-500/25 text-stone-800 dark:text-stone-200 hover:border-amber-500/60 hover:text-amber-700 dark:hover:text-amber-300"
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>

        {/* ============================================================
            MUSEUM WING NAVIGATION + SEARCH + SKILL FILTER BAR
           ============================================================ */}
        <div className="mt-12 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Wing Tabs */}
            <div className="flex flex-wrap gap-2">
              {museumWings.map((wing) => {
                const count =
                  wing.id === "all"
                    ? museumExhibits.length
                    : museumExhibits.filter((e) => e.wing === wing.id).length;
                const active = activeWing === wing.id;
                return (
                  <button
                    key={wing.id}
                    type="button"
                    onClick={() => {
                      setActiveWing(wing.id);
                      setActiveSkill(null);
                    }}
                    className={`rounded-lg px-3.5 py-2 font-mono2 text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
                      active
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-semibold shadow-md shadow-amber-500/20"
                        : "card-dark text-stone-700 dark:text-stone-300 hover:border-amber-500/50 hover:text-amber-700 dark:hover:text-amber-300"
                    }`}
                  >
                    <span
                      style={{
                        fontFamily: "'Segoe UI Historic', 'Noto Sans Egyptian Hieroglyphs', serif",
                      }}
                      className="text-sm leading-none"
                    >
                      {wing.glyph}
                    </span>
                    <span>{wing.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded ${
                        active
                          ? "bg-stone-950/15 text-stone-950"
                          : "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64 shrink-0">
              <Search
                size={14}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cert, issuer, or skill..."
                className="w-full pl-9 pr-8 py-2 rounded-lg card-dark text-xs font-mono2 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-amber-500/70"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-amber-500"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Active Skill Filter Banner */}
          {activeSkill && (
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 font-mono2 text-xs">
              <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200">
                <Sparkles size={14} className="text-amber-600 dark:text-amber-400" />
                <span>
                  Filtering exhibits proving skill:{" "}
                  <strong className="underline underline-offset-4">{activeSkill}</strong> (
                  {filteredExhibits.length} found)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveSkill(null)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-950/10 dark:bg-black/30 hover:bg-amber-500/25 text-amber-900 dark:text-amber-200 transition-colors"
              >
                <X size={12} /> Clear
              </button>
            </div>
          )}
        </div>

        {/* ============================================================
            3D GLASS-CASE MUSEUM GALLERY GRID
           ============================================================ */}
        {visibleExhibits.length === 0 ? (
          <div className="mt-10 card-dark rounded-2xl p-12 text-center">
            <p className="font-display text-lg font-semibold text-stone-800 dark:text-stone-200">
              No exhibits match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveWing("all");
                setActiveSkill(null);
                setQuery("");
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-amber-500 text-stone-950 font-mono2 text-xs font-semibold uppercase tracking-wider"
            >
              Reset Gallery View
            </button>
          </div>
        ) : (
          <motion.div layout className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {visibleExhibits.map((ex, i) => (
                <motion.div
                  layout
                  key={ex.id}
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, delay: Math.min((i % 6) * 0.04, 0.2) }}
                >
                  <Tilt3DCard
                    maxTilt={6}
                    className="card-dark card-dark-hover rounded-xl overflow-hidden h-full flex flex-col"
                  >
                    {/* Certificate Display Frame */}
                    <button
                      type="button"
                      onClick={() => setInspected(ex)}
                      className="group/img relative w-full aspect-[4/3] bg-stone-950/90 overflow-hidden border-b border-amber-500/20 focus:outline-none"
                    >
                      <img
                        src={ex.image}
                        alt={ex.title}
                        loading="lazy"
                        className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover/img:scale-[1.04]"
                      />

                      {/* Catalog Plaque Top-Left */}
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 border border-amber-400/40 font-mono2 text-[10px] text-amber-300 tracking-widest">
                        {ex.catalogNo}
                      </span>

                      {/* Distinction Badge Top-Right */}
                      {ex.distinction && (
                        <span className="absolute top-2.5 right-2.5 max-w-[65%] truncate px-2 py-0.5 rounded bg-amber-500/90 text-stone-950 font-mono2 text-[10px] font-bold uppercase tracking-wider shadow">
                          {ex.distinction}
                        </span>
                      )}

                      {/* Hover Inspect Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-black/45 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 border border-amber-400/50 font-mono2 text-[11px] text-amber-200 uppercase tracking-wider">
                          <ZoomIn size={13} /> Inspect Exhibit
                        </span>
                      </div>
                    </button>

                    {/* Curatorial Plaque Body */}
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 font-mono2 text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        <span className="truncate">{ex.issuer}</span>
                        <span className="text-stone-400 dark:text-stone-500 shrink-0">
                          {ex.date}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setInspected(ex)}
                        className="mt-2 text-left font-display text-base font-bold text-stone-900 dark:text-stone-100 hover:text-amber-700 dark:hover:text-amber-300 transition-colors leading-snug"
                      >
                        {ex.title}
                      </button>

                      <p className="mt-2 text-xs text-stone-600 dark:text-stone-400 leading-relaxed flex-1">
                        {ex.summary}
                      </p>

                      {/* Associated Skills Chips */}
                      <div className="mt-4 pt-3 border-t border-amber-500/15 flex flex-wrap gap-1.5">
                        {ex.skills.map((skill) => {
                          const isSelected = activeSkill === skill;
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => handleSelectSkill(skill)}
                              title={`Filter museum by ${skill}`}
                              className={`font-mono2 text-[10px] px-2 py-0.5 rounded border transition-colors ${
                                isSelected
                                  ? "bg-amber-500 text-stone-950 border-amber-400 font-semibold"
                                  : "bg-stone-200/70 dark:bg-stone-900/90 border-amber-500/20 text-stone-700 dark:text-stone-300 hover:border-amber-500/55 hover:text-amber-700 dark:hover:text-amber-300"
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Expand Full Museum Toggle */}
        {!isFiltered && filteredExhibits.length > INITIAL_VISIBLE && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="rounded-xl px-6 py-3 border border-amber-500/45 bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-200 font-mono2 text-xs uppercase tracking-widest font-semibold transition-all inline-flex items-center gap-2"
            >
              <Award size={15} />
              {showAll
                ? "Collapse to Highlight Exhibits"
                : `Explore All ${filteredExhibits.length} Gallery Exhibits`}
            </button>
          </div>
        )}
          </>
        )}
      </div>

      {/* ============================================================
          FULL-SCREEN MUSEUM INSPECTION LIGHTBOX
         ============================================================ */}
      <AnimatePresence>
        {inspected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspected(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0c0e15] border border-amber-400/40 shadow-2xl grid lg:grid-cols-[1.45fr_0.85fr]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setInspected(null)}
                aria-label="Close exhibit inspection"
                className="absolute top-3 right-3 z-20 p-2 rounded-lg bg-black/70 border border-amber-400/35 text-stone-200 hover:text-amber-300 hover:border-amber-400 transition-colors"
              >
                <X size={18} />
              </button>

              {/* High-Resolution Certificate Canvas */}
              <div className="relative bg-[#06070b] p-4 sm:p-6 flex items-center justify-center min-h-[280px] lg:min-h-[520px] border-b lg:border-b-0 lg:border-r border-amber-400/20">
                <img
                  src={inspected.image}
                  alt={inspected.title}
                  className="max-h-[70vh] w-auto object-contain rounded-lg shadow-2xl border border-amber-400/20"
                />

                {/* Prev / Next Gallery Walk Controls */}
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Previous exhibit"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 border border-amber-400/35 text-amber-200 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Next exhibit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 border border-amber-400/35 text-amber-200 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Curatorial Plaque Sidebar */}
              <div className="p-6 sm:p-7 flex flex-col justify-between text-stone-200">
                <div>
                  <div className="flex items-center gap-2 font-mono2 text-[11px] uppercase tracking-widest text-amber-400">
                    <span>{inspected.catalogNo}</span>
                    <span>·</span>
                    <span>{inspected.date}</span>
                  </div>

                  {inspected.distinction && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/45 font-mono2 text-[11px] text-amber-200 font-semibold">
                      <Award size={13} />
                      {inspected.distinction}
                    </div>
                  )}

                  <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-stone-50 leading-snug">
                    {inspected.title}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-amber-300/90">
                    {inspected.issuer}
                  </p>

                  <p className="mt-4 text-sm text-stone-400 leading-relaxed">
                    {inspected.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-amber-400/20">
                    <div className="font-mono2 text-[10px] uppercase tracking-widest text-amber-400/80 mb-2.5">
                      Verified Skills Associated With This Exhibit
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {inspected.skills.map((skill) => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleSelectSkill(skill)}
                          className="font-mono2 text-[11px] px-2.5 py-1 rounded-lg bg-stone-900 border border-amber-400/30 text-amber-100 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-amber-400/15 flex items-center justify-between font-mono2 text-[10px] text-stone-500 uppercase tracking-wider">
                  <span>Use ← / → keys to walk gallery</span>
                  <span>ESC to close</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
