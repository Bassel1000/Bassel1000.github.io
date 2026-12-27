import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  LayoutGrid,
  Linkedin,
  Search,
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

const EgyptianMuseum3D = lazy(() =>
  import("@/components/EgyptianMuseum3D").then((m) => ({ default: m.EgyptianMuseum3D }))
);

const INITIAL_VISIBLE = 12;

export function Credentials() {
  const [viewMode, setViewMode] = useState<"3d" | "catalog">("3d");
  const [activeWing, setActiveWing] = useState<MuseumWingId>("all");
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [inspected, setInspected] = useState<MuseumExhibit | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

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
        const hay =
          `${ex.title} ${ex.issuer} ${ex.date} ${ex.summary} ${ex.skills.join(" ")}`.toLowerCase();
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

  // Open / close native <dialog> via showModal() for proper top-layer, focus management, and Esc handling
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (inspected) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [inspected]);

  // Fallback for browsers without native <dialog closedby="any"> support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setInspected(null);
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isDialogContent) {
          dialog.close();
        }
      };
      dialog.addEventListener("click", handleBackdropClick);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("click", handleBackdropClick);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  // Arrow-key gallery navigation while dialog is open
  useEffect(() => {
    if (!inspected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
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
    <section
      id="credentials"
      className="relative border-b border-black/10 dark:border-white/10"
    >
      {viewMode === "3d" && (
        <Suspense
          fallback={
            <div className="h-[84vh] min-h-[580px] max-h-[820px] bg-[#07090d] flex items-center justify-center font-mono2 text-xs text-[#71717a]">
              Loading 3D Temple Museum...
            </div>
          }
        >
          <EgyptianMuseum3D
            onInspect={setInspected}
            onSwitchToCatalog={() => setViewMode("catalog")}
          />
        </Suspense>
      )}

      {viewMode === "catalog" && (
        <div className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#141517] dark:text-[#efece6]">
                  Credentials and certifications
                </h2>
                <p className="mt-4 max-w-[60ch] text-base text-[#3f4248] dark:text-[#b5bac4] leading-relaxed">
                  {allExhibitsForLightbox.length} verified degrees, internships, competition
                  honors, and technical certifications covering {totalUniqueSkills}+ skills. Select
                  any item to inspect the certificate or filter by skill.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <a
                  href={links.credly}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b3b6f] dark:text-[#c9a04f] hover:underline underline-offset-4"
                >
                  <CredlyIcon size={15} />
                  <span>Credly</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b3b6f] dark:text-[#c9a04f] hover:underline underline-offset-4"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* View mode switcher */}
            <div className="mt-8">
              <div
                role="group"
                aria-label="Credentials view mode"
                className="inline-flex rounded border border-black/15 dark:border-white/15 p-0.5 bg-[#eaeae3] dark:bg-[#13161d]"
              >
                <button
                  type="button"
                  aria-pressed={false}
                  onClick={() => setViewMode("3d")}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-xs font-medium text-[#5a5d64] dark:text-[#8e95a2] hover:text-[#141517] dark:hover:text-[#efece6] transition-colors"
                >
                  <Compass size={14} aria-hidden="true" />
                  <span>3D Temple Museum</span>
                </button>
                <button
                  type="button"
                  aria-pressed={true}
                  onClick={() => setViewMode("catalog")}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-xs font-medium bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11]"
                >
                  <LayoutGrid size={14} aria-hidden="true" />
                  <span>Catalog and skill index</span>
                </button>
              </div>
            </div>

            {/* Cornerstone University Degree */}
            <div className="mt-8 surface-panel rounded p-5 sm:p-7">
              <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 items-center">
                <button
                  type="button"
                  onClick={() => setInspected(universityExhibit)}
                  className="group relative rounded overflow-hidden border border-black/15 dark:border-white/15 bg-[#0b0d11] p-2 text-left"
                >
                  <div className="relative rounded-sm overflow-hidden aspect-[4/3]">
                    <img
                      src={universityExhibit.image}
                      alt={universityExhibit.title}
                      className="w-full h-full object-contain bg-[#0b0d11]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/80 text-[#efece6] text-xs font-medium">
                      <ZoomIn size={13} aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </div>
                </button>

                <div>
                  <p className="font-mono2 text-xs text-[#1b3b6f] dark:text-[#c9a04f]">
                    Academic degree — {universityExhibit.date}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#141517] dark:text-[#efece6] leading-tight">
                    {universityExhibit.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#5a5d64] dark:text-[#8e95a2]">
                    {universityExhibit.issuer} — {universityExhibit.distinction}
                  </p>
                  <p className="mt-4 text-sm text-[#3f4248] dark:text-[#b5bac4] leading-relaxed max-w-[60ch]">
                    {universityExhibit.summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-1.5">
                    {universityExhibit.skills.map((skill) => {
                      const selected = activeSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleSelectSkill(skill)}
                          className={`font-mono2 text-xs px-2.5 py-1 rounded border transition-colors ${
                            selected
                              ? "bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] border-transparent"
                              : "border-black/15 dark:border-white/15 text-[#3f4248] dark:text-[#b5bac4] hover:border-[#1b3b6f] dark:hover:border-[#c9a04f]"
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

            {/* Wing filters + search */}
            <div className="mt-10 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div role="group" aria-label="Filter exhibits by category" className="flex flex-wrap gap-2">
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
                        aria-pressed={active}
                        onClick={() => {
                          setActiveWing(wing.id);
                          setActiveSkill(null);
                        }}
                        className={`rounded px-3 py-1.5 text-xs font-medium transition-colors inline-flex items-center gap-2 border ${
                          active
                            ? "bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] border-transparent"
                            : "border-black/15 dark:border-white/15 text-[#5a5d64] dark:text-[#8e95a2] hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] hover:text-[#141517] dark:hover:text-[#efece6]"
                        }`}
                      >
                        <span>{wing.label}</span>
                        <span className="font-mono2 text-[11px] opacity-75">{count}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full md:w-64 shrink-0">
                  <label htmlFor="museum-search" className="visually-hidden">
                    Search credentials by title, issuer, or skill
                  </label>
                  <Search
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#5a5d64] dark:text-[#8e95a2]"
                  />
                  <input
                    id="museum-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search title, issuer, or skill"
                    className="w-full pl-9 pr-8 py-2 rounded border border-black/15 dark:border-white/15 bg-[#eaeae3] dark:bg-[#13161d] text-xs text-[#141517] dark:text-[#efece6] placeholder:text-[#5a5d64] dark:placeholder:text-[#8e95a2]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5a5d64] hover:text-[#141517] dark:hover:text-[#efece6]"
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {activeSkill && (
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded border border-[#1b3b6f]/30 dark:border-[#c9a04f]/30 bg-[#eaeae3] dark:bg-[#13161d] text-xs">
                  <span>
                    Filtered by skill: <strong>{activeSkill}</strong> ({filteredExhibits.length}{" "}
                    results)
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSkill(null)}
                    className="inline-flex items-center gap-1 font-medium text-[#1b3b6f] dark:text-[#c9a04f] hover:underline"
                  >
                    <X size={12} aria-hidden="true" />
                    <span>Clear filter</span>
                  </button>
                </div>
              )}
            </div>

            {/* Catalog grid */}
            {visibleExhibits.length === 0 ? (
              <div className="mt-10 surface-panel rounded p-10 text-center">
                <p className="font-display text-base font-semibold">
                  No credentials match this filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveWing("all");
                    setActiveSkill(null);
                    setQuery("");
                  }}
                  className="mt-4 px-4 py-2 rounded bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] text-xs font-medium"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleExhibits.map((ex) => (
                  <article
                    key={ex.id}
                    className="surface-panel rounded overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setInspected(ex)}
                      className="group relative w-full aspect-[4/3] bg-[#0b0d11] overflow-hidden border-b border-black/10 dark:border-white/10 text-left"
                    >
                      <img
                        src={ex.image}
                        alt={ex.title}
                        loading="lazy"
                        className="w-full h-full object-contain p-2"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 font-mono2 text-[10px] text-[#efece6]">
                        {ex.catalogNo}
                      </span>
                      {ex.distinction && (
                        <span className="absolute top-2.5 right-2.5 max-w-[60%] truncate px-2 py-0.5 rounded bg-[#c9a04f] text-[#0b0d11] text-[10px] font-semibold">
                          {ex.distinction}
                        </span>
                      )}
                    </button>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#5a5d64] dark:text-[#8e95a2]">
                        <span className="truncate font-medium text-[#1b3b6f] dark:text-[#c9a04f]">
                          {ex.issuer}
                        </span>
                        <span className="font-mono2 shrink-0">{ex.date}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setInspected(ex)}
                        className="mt-2 text-left font-display text-base font-bold text-[#141517] dark:text-[#efece6] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors leading-snug"
                      >
                        {ex.title}
                      </button>

                      <p className="mt-2 text-xs text-[#3f4248] dark:text-[#b5bac4] leading-relaxed flex-1">
                        {ex.summary}
                      </p>

                      <div className="mt-4 pt-3 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-1.5">
                        {ex.skills.map((skill) => {
                          const isSelected = activeSkill === skill;
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => handleSelectSkill(skill)}
                              className={`font-mono2 text-[10px] px-2 py-0.5 rounded border transition-colors ${
                                isSelected
                                  ? "bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] border-transparent"
                                  : "border-black/10 dark:border-white/10 text-[#5a5d64] dark:text-[#9aa1ae] hover:border-[#1b3b6f] dark:hover:border-[#c9a04f]"
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {!isFiltered && filteredExhibits.length > INITIAL_VISIBLE && (
              <div className="mt-10">
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="rounded px-5 py-2.5 border border-black/15 dark:border-white/15 text-sm font-medium text-[#141517] dark:text-[#efece6] hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] transition-colors inline-flex items-center gap-2"
                >
                  <Award size={15} aria-hidden="true" />
                  <span>
                    {showAll
                      ? "Show fewer credentials"
                      : `Show all ${filteredExhibits.length} credentials`}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Native <dialog closedby="any"> Exhibit Inspection Modal */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="exhibit-dialog-title"
        className="exhibit-dialog"
      >
        {inspected && (
          <div className="relative grid lg:grid-cols-[1.45fr_0.85fr]">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close exhibit inspection"
              className="absolute top-3 right-3 z-20 p-2 rounded bg-black/75 border border-white/15 text-[#efece6] hover:border-[#c9a04f] transition-colors"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="relative bg-[#07090d] p-4 sm:p-6 flex items-center justify-center min-h-[280px] lg:min-h-[520px] border-b lg:border-b-0 lg:border-r border-white/10">
              <img
                src={inspected.image}
                alt={inspected.title}
                className="max-h-[70vh] w-auto object-contain rounded-sm"
              />

              <button
                type="button"
                onClick={() => navigateLightbox(-1)}
                aria-label="Previous exhibit"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 border border-white/15 text-[#efece6] hover:border-[#c9a04f] transition-colors"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigateLightbox(1)}
                aria-label="Next exhibit"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 border border-white/15 text-[#efece6] hover:border-[#c9a04f] transition-colors"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="font-mono2 text-xs text-[#c9a04f]">
                  {inspected.catalogNo} — {inspected.date}
                </p>

                {inspected.distinction && (
                  <p className="mt-2 text-xs font-medium text-[#efece6]">
                    {inspected.distinction}
                  </p>
                )}

                <h3
                  id="exhibit-dialog-title"
                  className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#efece6] leading-snug"
                >
                  {inspected.title}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[#8e95a2]">{inspected.issuer}</p>

                <p className="mt-4 text-sm text-[#b5bac4] leading-relaxed">{inspected.summary}</p>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-xs font-medium text-[#8e95a2] mb-2.5">
                    Associated skills (select to filter catalog)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {inspected.skills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleSelectSkill(skill)}
                        className="font-mono2 text-xs px-2.5 py-1 rounded bg-white/[0.05] border border-white/10 text-[#efece6] hover:border-[#c9a04f] transition-colors"
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#8e95a2]">
                <span>Use left and right arrow keys to browse</span>
                <span>Press Esc to close</span>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
