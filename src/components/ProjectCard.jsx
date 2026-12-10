import { useRef, useState } from "react";
import useInView from "../hooks/useInView";
import { PROJECT_DETAILS } from "../data/ProjectDetails";

function isValidUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim());
}

export default function ProjectCard({
  project,
  category,
  year,
  index,
  onOpenDetail,
}) {
  const ref = useRef(null);
  const visible = useInView(ref);
  const [imageHovered, setImageHovered] = useState(false);

  const hasCaseStudy = Boolean(
    project.detailKey && PROJECT_DETAILS[project.detailKey]
  );
  const rawGithub =
    project.github ||
    (project.detailKey ? PROJECT_DETAILS[project.detailKey]?.github : undefined);
  const rawLive =
    project.link ||
    (project.detailKey
      ? PROJECT_DETAILS[project.detailKey]?.liveLink
      : undefined);

  const githubUrl = isValidUrl(rawGithub) ? rawGithub.trim() : null;
  const liveUrl = isValidUrl(rawLive) ? rawLive.trim() : null;
  const metaLabel =
    [category, year].filter(Boolean).join(" · ") || project.company || "";

  const handleOpenCaseStudy = () => {
    if (hasCaseStudy) onOpenDetail(project.detailKey);
  };

  const previewContent = (
    <div
      className="w-full h-full relative"
      style={{
        transition: "transform 0.5s ease",
        transform: imageHovered ? "scale(1.02)" : "scale(1)",
        background: project.color || "#141310",
      }}
    >
      {/* Real screenshot if available */}
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            display: "block",
          }}
        />
      ) : null}

      {/* Dark overlay on hover */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(10,9,7,0.55)",
          opacity: imageHovered ? 1 : 0,
          transition: "opacity 0.35s ease",
        }}
      />

      {/* "Read Case Study" label — appears on hover */}
      {hasCaseStudy && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: imageHovered
              ? "translate(-50%, -50%)"
              : "translate(-50%, calc(-50% + 10px))",
            opacity: imageHovered ? 1 : 0,
            transition: "all 0.35s ease",
            background: "rgba(15,14,11,0.8)",
            backdropFilter: "blur(10px)",
            borderRadius: "999px",
            padding: "10px 22px",
            whiteSpace: "nowrap",
            border: "1px solid rgba(200,185,154,0.3)",
          }}
        >
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "11px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#c8b99a",
            }}
          >
            Read Case Study ↗
          </span>
        </div>
      )}

      {/* Arrow button (bottom-right) */}
      {hasCaseStudy && (
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            right: "16px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: imageHovered
              ? "scale(1.15) rotate(-45deg)"
              : "scale(1) rotate(0deg)",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M1 6h10M6 1l5 5-5 5"
              stroke="#fff"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );

  return (
    <article
      ref={ref}
      className="h-full min-w-0 flex flex-col rounded-2xl overflow-hidden border border-[#2a2820] hover:border-[#3a3528] bg-[#141310]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.7s ease ${index * 140}ms, transform 0.7s ease ${index * 140}ms, border-color 0.3s ease`,
      }}
    >
      {/* ── 1. Project screenshot / preview image ── */}
      {hasCaseStudy ? (
        <button
          type="button"
          onClick={handleOpenCaseStudy}
          onMouseEnter={() => setImageHovered(true)}
          onMouseLeave={() => setImageHovered(false)}
          aria-label={`Open case study for ${project.title}`}
          className="w-full p-0 border-x-0 border-t-0 border-b border-[#2a2820] overflow-hidden block text-left bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c8b99a]"
          style={{ aspectRatio: "2 / 1" }}
        >
          {previewContent}
        </button>
      ) : (
        <div
          className="w-full border-b border-[#2a2820] overflow-hidden"
          style={{ aspectRatio: "2 / 1" }}
        >
          {previewContent}
        </div>
      )}

      {/* ── Card body ── */}
      <div className="p-6 flex-1 min-w-0 flex flex-col">
        {/* 2. Project category and year */}
        {metaLabel && (
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-[11px] uppercase tracking-[0.15em] text-[#7a7060] mb-1"
          >
            {metaLabel}
          </p>
        )}

        {/* 3. Project title */}
        <h3
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="text-xl text-[#f5f0e8] mb-2 font-normal"
        >
          {project.title}
        </h3>

        {/* 4. Short project description */}
        <p
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-sm text-[#8a8070] leading-relaxed"
        >
          {project.description}
        </p>

        {/* Bottom area pinned so cards stay aligned across each row */}
        <div className="mt-auto pt-4 flex flex-col gap-4">
          {/* 5. Technology tags */}
          {Array.isArray(project.tags) && project.tags.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {project.tags.map((t) => (
                <span
                  key={t}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-[10px] uppercase tracking-widest text-[#6a6050] border border-[#3a3528] px-2.5 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {/* 6. Project action links */}
          {(hasCaseStudy || githubUrl || liveUrl) && (
            <div className="flex items-center gap-5 flex-wrap pt-0.5">
              {hasCaseStudy && (
                <button
                  type="button"
                  onClick={handleOpenCaseStudy}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-xs text-[#c8b99a] hover:text-[#f5f0e8] transition-colors duration-300 cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8b99a] rounded-sm"
                >
                  Case Study →
                </button>
              )}

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-xs text-[#c8c0b0] hover:text-[#c8b99a] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8b99a] rounded-sm"
                >
                  GitHub
                </a>
              )}

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-xs text-[#c8c0b0] hover:text-[#c8b99a] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8b99a] rounded-sm"
                >
                  Live
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
