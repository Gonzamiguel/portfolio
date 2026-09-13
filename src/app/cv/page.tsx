import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/cv/PrintButton";
import {
  education,
  experience,
  projects,
  siteConfig,
} from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum de ${siteConfig.name} — ${siteConfig.identityBadge}.`,
};

export default function CvPage() {
  return (
    <div className="min-h-full bg-zinc-50">
      <div className="no-print mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-sm text-zinc-600 transition-colors duration-200 hover:text-zinc-950"
        >
          ← Volver al portfolio
        </Link>
        <PrintButton />
      </div>

      <article className="mx-auto max-w-3xl px-4 pb-16 text-zinc-950 sm:px-6 print:max-w-none print:px-0 print:pb-0">
        <header className="border-b border-zinc-200 pb-6">
          <p className="font-mono text-xs text-sky-700">
            {siteConfig.identityBadge}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            {siteConfig.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            {siteConfig.headline}
          </p>
          <p className="mt-4 font-mono text-xs text-zinc-400">
            {siteConfig.email} · GitHub · LinkedIn
          </p>
        </header>

        <section className="mt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
            Experiencia
          </h2>
          <ul className="mt-3 space-y-5">
            {experience.map((role) => (
              <li key={`${role.company}-${role.period}`}>
                <p className="text-sm font-semibold">{role.title}</p>
                <p className="text-sm text-zinc-600">
                  {role.company} · {role.location}
                </p>
                <p className="font-mono text-xs text-zinc-400">{role.period}</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-zinc-600">
                  {role.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
            Educación
          </h2>
          <ul className="mt-3 space-y-3">
            {education.map((item) => (
              <li key={`${item.title}-${item.institution}`}>
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-sm text-zinc-600">
                  {item.institution}
                  {item.status ? ` · ${item.status}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
            Proyectos
          </h2>
          <ul className="mt-3 space-y-4">
            {projects.map((project) => (
              <li key={project.id}>
                <p className="text-sm font-semibold">{project.title}</p>
                <p className="font-mono text-xs text-emerald-700">
                  {project.metric} — {project.metricContext}
                </p>
                <p className="mt-1 text-sm text-zinc-600">{project.solution}</p>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
