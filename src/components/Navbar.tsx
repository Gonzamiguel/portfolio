"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { navLinks, siteConfig } from "@/data/portfolioData";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-zinc-200 bg-zinc-50/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="/#inicio"
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700/40"
        >
          <span className="truncate text-sm font-semibold tracking-tight text-zinc-950">
            {siteConfig.name}
          </span>
          <span className="hidden rounded-full border border-zinc-200/80 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700 sm:inline-flex">
            {siteConfig.identityBadge}
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Secciones"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2.5 py-1.5 text-sm text-zinc-600 transition-all duration-200 hover:text-zinc-950"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <NavActions />
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50 sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
          <span className="sr-only">Abrir menú</span>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="space-y-3 border-t border-zinc-200 bg-white px-4 py-4 sm:hidden"
        >
          <span className="inline-flex rounded-full border border-zinc-200/80 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700">
            {siteConfig.identityBadge}
          </span>
          <nav className="flex flex-col gap-1" aria-label="Secciones móviles">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 text-sm text-zinc-600 transition-all duration-200 hover:bg-zinc-50 hover:text-zinc-950"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <NavActions stacked />
        </div>
      ) : null}
    </header>
  );
}

function NavActions({ stacked = false }: { stacked?: boolean }) {
  return (
    <div className={stacked ? "flex flex-col gap-2" : "flex items-center gap-2"}>
      <a
        href={siteConfig.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50 ${
          stacked ? "w-full" : ""
        }`}
      >
        <GitHubIcon className="size-4" />
        GitHub
      </a>
      <a
        href="/#contacto"
        className={`inline-flex items-center justify-center rounded-xl bg-zinc-900 px-3 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-zinc-800 ${
          stacked ? "w-full" : ""
        }`}
      >
        Hablemos
      </a>
    </div>
  );
}
