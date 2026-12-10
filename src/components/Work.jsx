import { useState } from "react";
import FadeIn from "./FadeIn";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { PROJECTS } from "../data/content";

const FILTERS = ["All", "DevOps", "Full-stack"];
const DEFAULT_VISIBLE_COUNT = 4;

function parseProjectMeta(project) {
  const rawCategory =
    typeof project.category === "string" ? project.category.trim() : "";
  const rawYear =
    project.year !== undefined && project.year !== null
      ? String(project.year).trim()
      : "";

  if (rawCategory || rawYear) {
    return { category: rawCategory, year: rawYear };
  }

  if (typeof project.company === "string" && project.company.trim()) {
    const parts = project.company
      .split("·")
      .map((part) => part.trim())
      .filter(Boolean);

    if (parts.length >= 2) {
      const lastPart = parts[parts.length - 1];
      const year = /^\d{4}$/.test(lastPart) ? parts.pop() : "";
      return { category: parts.join(" · "), year };
    }

    if (parts.length === 1) {
      return /^\d{4}$/.test(parts[0])
        ? { category: "", year: parts[0] }
        : { category: parts[0], year: "" };
    }
  }

  return { category: "", year: "" };
}

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeDetail, setActiveDetail] = useState(null);

  const projectsWithMeta = PROJECTS.map((project) => ({
    project,
    ...parseProjectMeta(project),
  }));

  const filteredProjects =
    activeFilter === "All"
      ? projectsWithMeta
      : projectsWithMeta.filter(
          ({ category }) =>
            category.toLowerCase() === activeFilter.toLowerCase()
        );

  const hasMoreProjects = filteredProjects.length > DEFAULT_VISIBLE_COUNT;
  const visibleProjects =
    isExpanded || !hasMoreProjects
      ? filteredProjects
      : filteredProjects.slice(0, DEFAULT_VISIBLE_COUNT);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setIsExpanded(false);
  };

  return (
    <section id="work" className="px-8 py-24">
      {/* Section heading */}
      <FadeIn className="lg:w-2/3 mb-12">
        <div className="flex items-center gap-3 mb-3">
          <span
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-[10px] uppercase tracking-[0.2em] text-[#5a5448]"
          >
            02
          </span>
          <span
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-[10px] uppercase tracking-[0.2em] text-[#5a5448]"
          >
            Work
          </span>
        </div>

        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(26px, 3vw, 38px)",
            fontWeight: 400,
          }}
          className="text-[#f5f0e8]"
        >
          Selected Projects
        </h2>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-2">
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-sm text-[#8a8070] font-light"
          >
            A selection of projects I'd like you to see first.
          </p>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2 md:flex-shrink-0"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  aria-pressed={isActive}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className={`text-xs px-4 py-1.5 rounded-full border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8b99a] ${
                    isActive
                      ? "bg-[#c8b99a] text-[#0f0e0b] border-[#c8b99a]"
                      : "bg-transparent text-[#8a8070] border-[#3a3528] hover:border-[#c8b99a] hover:text-[#f5f0e8]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </FadeIn>

      {/* 2-column desktop grid (2/3 width left-aligned); 1-column full width on mobile/tablet */}
      {visibleProjects.length > 0 ? (
        <>
          <div
            id="projects-grid"
            className="grid grid-cols-1 lg:grid-cols-2 lg:w-2/3 gap-6 items-stretch"
          >
            {visibleProjects.map(({ project, category, year }, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                category={category}
                year={year}
                index={i}
                onOpenDetail={(key) => setActiveDetail(key)}
              />
            ))}
          </div>

          {hasMoreProjects && (
            <div className="lg:w-2/3 flex justify-center mt-10">
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                aria-expanded={isExpanded}
                aria-controls="projects-grid"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-[11px] uppercase tracking-[0.15em] text-[#c8c0b0] hover:text-[#c8b99a] border border-[#3a3528] hover:border-[#c8b99a] px-7 py-3 rounded-full bg-transparent transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8b99a]"
              >
                {isExpanded ? "SHOW LESS" : "VIEW MORE ↓"}
              </button>
            </div>
          )}
        </>
      ) : (
        <p
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="lg:w-2/3 text-sm text-[#8a8070]"
        >
          No projects found in this category.
        </p>
      )}

      {/* Modal — renders when a detailKey is active */}
      {activeDetail && (
        <ProjectModal
          detailKey={activeDetail}
          onClose={() => setActiveDetail(null)}
        />
      )}
    </section>
  );
}
