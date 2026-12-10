import { useState } from "react";
import FadeIn from "./FadeIn";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { PROJECTS } from "../data/content";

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
  const [activeDetail, setActiveDetail] = useState(null);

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

        <p
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-sm text-[#8a8070] font-light mt-2"
        >
          A selection of projects I'd like you to see first.
        </p>
      </FadeIn>

      {/* 2-column desktop grid (2/3 width left-aligned); 1-column full width on mobile/tablet */}
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:w-2/3 gap-6 items-stretch">
        {PROJECTS.map((project, i) => {
          const { category, year } = parseProjectMeta(project);
          return (
            <ProjectCard
              key={project.title}
              project={project}
              category={category}
              year={year}
              index={i}
              onOpenDetail={(key) => setActiveDetail(key)}
            />
          );
        })}
      </div>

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
