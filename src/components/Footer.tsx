import { Calendar, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/data/portfolioData";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contacto" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-700">
          Contacto
        </p>
        <h2 className="mt-4 max-w-3xl text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
          ¿Tenés un proyecto en mente o una vacante técnica en tu equipo?
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
          Escribime con el contexto y el plazo. Respondo con un alcance concreto,
          no con una plantilla.
        </p>

        <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50"
          >
            <LinkedInIcon className="size-4" />
            LinkedIn
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50"
          >
            <Mail className="size-4" aria-hidden />
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-zinc-800"
          >
            <Calendar className="size-4" aria-hidden />
            Agendar llamada
          </a>
        </div>
      </div>

      <div className="border-t border-zinc-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. {siteConfig.identityBadge}.
          </p>
          <p className="font-mono">{siteConfig.email}</p>
        </div>
      </div>
    </footer>
  );
}
