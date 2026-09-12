import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/portfolioData";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[calc(100svh-3.5rem)] scroll-mt-24 flex-col justify-center overflow-hidden border-b border-zinc-200"
    >
      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 font-mono text-[12px] text-zinc-600">
          <span className="relative flex size-2" aria-hidden>
            <span className="live-dot absolute inline-flex size-full rounded-full bg-emerald-600/50" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
          </span>
          <span>{siteConfig.availability}</span>
        </p>

        <h1 className="mt-6 max-w-4xl text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
          {siteConfig.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600">
          {siteConfig.subheadline}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#proyectos"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-zinc-800"
          >
            Explorar Proyectos
            <ArrowRight className="size-4" aria-hidden />
          </a>
          <Link
            href={siteConfig.cvUrl}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50"
          >
            Descargar CV
          </Link>
        </div>
      </div>
    </section>
  );
}
