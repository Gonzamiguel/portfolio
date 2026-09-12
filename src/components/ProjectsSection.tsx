"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AuthorshipBadge } from "@/components/ui/AuthorshipBadge";
import {
  projectCategoryLabel,
  projectMatchesTrack,
  projectPath,
  projectTracks,
  projects,
  type ProjectTrack,
} from "@/data/portfolioData";

const PREVIEW_COUNT = 6;

export function ProjectsSection() {
  const [track, setTrack] = useState<ProjectTrack>("all");
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(
    () =>
      projects
        .map((project, index) => ({ project, index }))
        .filter(({ project }) => projectMatchesTrack(project.filter, track)),
    [track],
  );

  const visible = expanded ? filtered : filtered.slice(0, PREVIEW_COUNT);
  const hiddenCount = filtered.length - PREVIEW_COUNT;

  return (
    <section
      id="proyectos"
      className="flex min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex-col justify-center border-b border-zinc-200 bg-white"
      aria-labelledby="proyectos-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700">
              Proyectos
            </p>
            <h2
              id="proyectos-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
            >
              Seis piezas. Un criterio.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-600">
            Producto propio es algo que construyo y vendo. Trabajo independiente
            es un encargo para un cliente.
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar por enfoque"
        >
          {projectTracks.map((item) => {
            const selected = track === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setTrack(item.id);
                  setExpanded(false);
                }}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-all duration-200 ${
                  selected
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <ol className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">
          {visible.map(({ project, index }) => (
            <li key={project.id}>
              <Link
                href={projectPath(project.id)}
                className="group grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 py-4 transition-colors duration-200 hover:bg-zinc-50 sm:grid-cols-[2.5rem_minmax(0,1fr)_8.5rem_7.5rem_1.25rem] sm:gap-x-6 sm:py-5"
              >
                <span className="font-mono text-xs text-zinc-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-base font-semibold tracking-tight text-zinc-950">
                      {project.title}
                    </p>
                    <AuthorshipBadge authorship={project.authorship} />
                  </div>
                  <p className="mt-0.5 truncate text-sm text-zinc-600">
                    {project.summary}
                  </p>
                </div>
                <span className="col-start-2 font-mono text-[11px] text-zinc-400 sm:col-start-auto">
                  {projectCategoryLabel[project.filter]}
                </span>
                <span
                  className={`col-start-2 font-mono text-sm font-medium sm:col-start-auto sm:text-right ${
                    project.filter === "full-stack"
                      ? "text-emerald-700"
                      : "text-sky-700"
                  }`}
                >
                  {project.metric}
                </span>
                <ArrowUpRight
                  className="col-start-2 size-4 text-zinc-300 transition-all duration-200 group-hover:text-zinc-950 sm:col-start-auto"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ol>

        {hiddenCount > 0 ? (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm text-zinc-700 transition-all duration-200 hover:border-zinc-300 hover:bg-white hover:text-zinc-950"
            >
              {expanded ? "Ver menos" : `Ver más (${hiddenCount})`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
