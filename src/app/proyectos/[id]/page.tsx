import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { Navbar } from "@/components/Navbar";
import { ProjectGallery } from "@/components/ProjectGallery";
import { AuthorshipBadge } from "@/components/ui/AuthorshipBadge";
import {
  getProject,
  projectCategoryLabel,
  projectPath,
  projects,
  siteConfig,
} from "@/data/portfolioData";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return { title: "Proyecto" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  const others = projects.filter((item) => item.id !== project.id).slice(0, 3);
  const isProduction = project.filter === "full-stack";

  return (
    <div className="min-h-full bg-zinc-50">
      <Navbar />
      <article className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/#proyectos"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-600 transition-colors duration-200 hover:text-zinc-950"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Todos los proyectos
        </Link>

        <header className="mt-8 border-b border-zinc-200 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-700">
              {projectCategoryLabel[project.filter]}
            </p>
            <AuthorshipBadge authorship={project.authorship} />
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            {project.lede}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-500">
            {project.authorshipNote}
          </p>
          <p
            className={`mt-6 font-mono text-2xl font-semibold ${
              isProduction ? "text-emerald-700" : "text-sky-700"
            }`}
          >
            {project.metric}
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-400">
            {project.metricContext}
          </p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-zinc-200/80 bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-700"
              >
                {tag}
              </li>
            ))}
          </ul>
        </header>

        {project.gallery?.length ? (
          <ProjectGallery shots={project.gallery} />
        ) : null}

        <div className="mt-8 space-y-5 text-base leading-relaxed text-zinc-600">
          {project.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        {project.collaborators?.length ? (
          <section className="mt-10 border-t border-zinc-200 pt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
              Equipo
            </p>
            <ul className="mt-4 space-y-3">
              {project.collaborators.map((person) => (
                <li key={person.url}>
                  <a
                    href={person.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <span>
                      <span className="text-sm font-medium text-zinc-950 group-hover:underline">
                        {person.name}
                      </span>
                      <span className="ml-2 font-mono text-[11px] text-zinc-400">
                        {person.role}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400 group-hover:text-zinc-700">
                      Portfolio ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <dl className="mt-10 space-y-6 border-t border-zinc-200 pt-8">
          <ArticleFact term="Problema" detail={project.problem} />
          <ArticleFact term="Solución & pipeline" detail={project.solution} />
          <ArticleFact term="Límite / alcance" detail={project.limitation} />
        </dl>

        {project.sqlPreview ? (
          <div className="mt-10 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
            <p className="border-b border-zinc-200 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
              SQL
            </p>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-sky-800">
              <code>{project.sqlPreview}</code>
            </pre>
          </div>
        ) : null}

        <div className="mt-10 flex flex-col gap-2 sm:flex-row">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-zinc-800"
            >
              <ExternalLink className="size-3.5" aria-hidden />
              Ver demo
            </a>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-800 transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50"
            >
              <GitHubIcon className="size-3.5" />
              Ver SQL & repo
            </a>
          ) : null}
        </div>

        <aside className="mt-16 border-t border-zinc-200 pt-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            Más piezas
          </p>
          <ul className="mt-4 space-y-3">
            {others.map((item) => (
              <li key={item.id}>
                <Link
                  href={projectPath(item.id)}
                  className="group flex items-baseline justify-between gap-4"
                >
                  <span className="text-sm font-medium text-zinc-950 group-hover:underline">
                    {item.title}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-zinc-400">
                    {item.metric}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-mono text-xs text-zinc-400">
            {siteConfig.name} · {siteConfig.identityBadge}
          </p>
        </aside>
      </article>
    </div>
  );
}

function ArticleFact({ term, detail }: { term: string; detail: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
        {term}
      </dt>
      <dd className="mt-2 text-sm leading-relaxed text-zinc-600">{detail}</dd>
    </div>
  );
}
