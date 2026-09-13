"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutCopy, education, experience } from "@/data/portfolioData";

type AboutPanel = "educacion" | "experiencia";

const panels: { id: AboutPanel; label: string }[] = [
  { id: "educacion", label: "Educación" },
  { id: "experiencia", label: "Experiencia" },
];

export function AboutSection() {
  const [panel, setPanel] = useState<AboutPanel>("experiencia");

  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 border-b border-zinc-200 bg-white"
      aria-labelledby="sobre-mi-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sobre mí"
          title="Un perfil híbrido, una sola forma de construir"
        />
        <h2 id="sobre-mi-heading" className="sr-only">
          Sobre mí
        </h2>

        <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-zinc-600">
          <p>{aboutCopy.first}</p>
          <p>{aboutCopy.second}</p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Educación o experiencia"
        >
          {panels.map((item) => {
            const selected = panel === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setPanel(item.id)}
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

        <div className="mt-6 min-h-52 border-t border-zinc-200 pt-6">
          {panel === "experiencia" ? (
            <div>
              {experience.map((role) => (
                <div key={`${role.company}-${role.period}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="text-lg font-semibold tracking-tight text-zinc-950">
                      {role.company}
                    </p>
                    <p className="font-mono text-[11px] font-bold text-zinc-700">
                      {role.period}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-zinc-600">
                    {role.title} · {role.location}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-600">
                    {role.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-zinc-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <ul className="divide-y divide-zinc-200">
              {education.map((item) => (
                <li
                  key={`${item.title}-${item.institution}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold tracking-tight text-zinc-950">
                      {item.title}
                    </p>
                    <p className="text-sm text-zinc-600">{item.institution}</p>
                  </div>
                  {item.status ? (
                    <p className="font-mono text-[11px] text-zinc-400">
                      {item.status}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
