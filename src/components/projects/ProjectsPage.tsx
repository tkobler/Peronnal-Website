"use client";

import Image from "next/image";
import { useState } from "react";
import { handleImageError } from "@/lib/imageHandlers";
import { getFeaturedProjects, type ProjectDomain } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { useHashScroll } from "@/hooks/useHashScroll";

const DOMAIN_KEYS: ProjectDomain[] = [
  "Embedded Systems & Electronics",
  "Robotics & Autonomous Control",
  "Biomedical & Precision Instrumentation",
  "Mechanism Design & Fabrication",
];

export default function ProjectsPage() {
  const { t } = useLanguage();
  const allProjects = getFeaturedProjects();
  // flippingId is read-only now that project detail pages are disabled —
  // the "flip into detail" animation has no trigger, so the setter is gone.
  const [flippingId] = useState<string | null>(null);
  const [activeDomain, setActiveDomain] = useState<ProjectDomain | null>(null);

  const projects = activeDomain
    ? allProjects.filter((p) => p.domain === activeDomain)
    : allProjects;

  useHashScroll();

  return (
    <main className="relative">
      {/* 1. RESTORED CENTERED HEADER */}
      <section
        className="section-light relative grid min-h-[40vh] place-items-center"
        style={{ padding: "var(--space-xl) var(--container-padding)" }}
        data-section-theme="light"
      >
        <div className="relative z-10 flex flex-col items-center text-center">
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.9] tracking-tight">
            {t.projects.heading}
          </h1>
          <p className="hero-subtitle mt-6 max-w-2xl">
            {t.projects.subtitle}
          </p>
          <div
            role="group"
            aria-label="Filter projects by domain"
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            <button
              aria-pressed={activeDomain === null}
              onClick={() => setActiveDomain(null)}
              className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-all duration-200 ${
                activeDomain === null
                  ? "bg-black text-white"
                  : "border border-black/20 text-black/60 hover:bg-black/5 active:opacity-80"
              }`}
            >
              {t.projects.filterAll}
            </button>
            {DOMAIN_KEYS.map((domain) => (
              <button
                key={domain}
                aria-pressed={activeDomain === domain}
                onClick={() => setActiveDomain(domain)}
                className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-all duration-200 ${
                  activeDomain === domain
                    ? "bg-black text-white"
                    : "border border-black/20 text-black/60 hover:bg-black/5 active:opacity-80"
                }`}
              >
                {t.projects.domains[domain]?.name ?? domain}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PROJECT LISTINGS (2-COLUMN) */}
      {projects.map((project, i) => {
        const theme = i % 2 === 0 ? "dark" : "light";
        const isFlipping = flippingId === project.id;
        const tc = t.projectsContent[project.id];
        const documents = tc?.detail.documents ?? project.detail.documents;

        return (
          <section
            key={project.id}
            id={project.id}
            className={`${theme === "dark" ? "section-dark" : "section-light"} relative min-h-screen py-16 lg:py-0 lg:h-screen flex items-center lg:overflow-hidden ${isFlipping ? "project-transition-container project-leaving" : "project-transition-container"}`}
            data-section-theme={theme}
          >
            <div className="project-transition-inner relative z-10 w-full px-[var(--container-padding)]">
              <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-center">

                {/* LEFT COLUMN: Main Info & New Description Structure */}
                <div className="flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="card-number block font-mono text-xl opacity-50">{project.number}</span>
                    {project.status === "in-progress" && (
                      <span className="rounded-full border border-current/30 px-3 py-0.5 font-mono text-[11px] uppercase tracking-widest opacity-70">
                        {t.projects.inProgressLabel}
                      </span>
                    )}
                  </div>
                  <h2 className="card-title mt-2 text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1]">{tc?.title ?? project.title}</h2>
                  <p className="card-tagline mt-3 text-lg opacity-80">{tc?.tagline ?? project.tagline}</p>
                  <p className="card-descriptor mt-1 text-xs uppercase tracking-widest opacity-40">{tc?.descriptor ?? project.descriptor}</p>

                  <div className="mt-10 space-y-8">
                    <div>
                      <h4 className="text-[11px] uppercase tracking-widest font-bold opacity-40 mb-2">{t.projects.contextLabel}</h4>
                      <p className="text-sm leading-relaxed max-w-md opacity-90">{tc?.detail.description.why ?? project.detail.description.why}</p>
                    </div>
                    <div>
                      <h4 className="text-[11px] uppercase tracking-widest font-bold opacity-40 mb-2">{t.projects.solutionLabel}</h4>
                      <p className="text-sm leading-relaxed max-w-md opacity-90">{tc?.detail.description.what ?? project.detail.description.what}</p>
                    </div>
                    <div>
                      <h4 className="text-[11px] uppercase tracking-widest font-bold opacity-40 mb-2">{t.projects.implementationLabel}</h4>
                      <p className="text-sm leading-relaxed max-w-md opacity-90">{tc?.detail.description.how ?? project.detail.description.how}</p>
                    </div>
                  </div>

                  {/* Detail pages temporarily disabled */}
                  <div className="mt-10" />
                </div>

                {/* RIGHT COLUMN: Picture & Meta Info Below */}
                <div className="flex flex-col gap-6">
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-current/5 shadow-2xl">
                    <Image
                      src={project.heroImage}
                      alt={tc?.title ?? project.title}
                      fill
                      sizes="(max-width: 768px) 90vw, 50vw"
                      className="object-cover"
                      onError={handleImageError}
                    />
                  </div>

                  <div className="border-t border-current/10 pt-6">
                    <div className="flex items-baseline justify-between gap-4 text-[11px] uppercase tracking-widest opacity-40 font-bold">
                      <h3>{t.projects.roleLabel}</h3>
                      <p className="shrink-0">
                        <span className="sr-only">{t.projects.durationLabel}: </span>
                        {tc?.detail.duration ?? project.detail.duration}
                      </p>
                    </div>
                    <p className="mt-1.5 text-[clamp(1.1rem,1.8vw,1.5rem)] font-semibold leading-snug">{tc?.detail.role ?? project.detail.role}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.detail.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-current/5 border border-current/10 opacity-70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.detail.link || project.detail.sourceLink || project.detail.documentaryLink || documents?.length) && (
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      {project.detail.link && (
                        <a
                          href={project.detail.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-fit text-sm font-medium underline underline-offset-4 opacity-80 transition-opacity duration-200 hover:opacity-100"
                        >
                          {t.projects.learnMoreLabel}
                        </a>
                      )}
                      {project.detail.documentaryLink && (
                        <a
                          href={project.detail.documentaryLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-fit text-sm font-medium underline underline-offset-4 opacity-80 transition-opacity duration-200 hover:opacity-100"
                        >
                          {t.projects.documentaryLabel}
                        </a>
                      )}
                      {documents?.map((doc) => (
                        <a
                          key={doc.href}
                          href={doc.href}
                          download={doc.filename}
                          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium underline underline-offset-4 opacity-80 transition-opacity duration-200 hover:opacity-100"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="shrink-0 opacity-60">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                          {doc.label}
                          <span className="sr-only"> (PDF)</span>
                        </a>
                      ))}
                      {project.detail.sourceLink && (
                        <a
                          href={project.detail.sourceLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-fit text-xs font-mono uppercase tracking-wider underline underline-offset-4 opacity-40 transition-opacity duration-200 hover:opacity-70"
                        >
                          {t.projects.sourceLabel}
                        </a>
                      )}
                    </div>
                  )}
                </div>

              </div>
            </div>
          </section>
        );
      })}

      {/* 3. FOOTER SPACER */}
      <section
        className="section-dark relative grid h-[20vh] place-items-center overflow-hidden"
        data-section-theme="dark"
      />
    </main>
  );
}