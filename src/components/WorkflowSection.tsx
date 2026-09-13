"use client";

import { useState } from "react";
import { Database, LineChart, PanelsTopLeft } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { techStacks, workflowSteps } from "@/data/portfolioData";

const icons = [LineChart, Database, PanelsTopLeft] as const;
const tones = [
  "border-sky-200 bg-sky-50 text-sky-800",
  "border-zinc-200 bg-zinc-100 text-zinc-700",
  "border-emerald-200 bg-emerald-50 text-emerald-800",
] as const;

export function WorkflowSection() {
  const [flipped, setFlipped] = useState<string | null>(null);

  return (
    <section
      id="metodologia"
      className="scroll-mt-24 border-b border-zinc-200 bg-white"
      aria-labelledby="metodologia-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Cómo trabajo"
          title="Un enfoque end-to-end, no dos oficios en paralelo"
          description="El mismo criterio técnico conecta la captura del dato, la lógica del sistema y la experiencia de usuario."
        />
        <h2 id="metodologia-heading" className="sr-only">
          Metodología
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {workflowSteps.map((step, index) => {
            const Icon = icons[index];
            const isFlipped = flipped === step.id;
            const stack = techStacks.find(
              (group) => group.group === step.stackGroup,
            );

            return (
              <div key={step.id} className="h-80 [perspective:1200px]">
                <button
                  type="button"
                  aria-pressed={isFlipped}
                  onClick={() =>
                    setFlipped((current) =>
                      current === step.id ? null : step.id,
                    )
                  }
                  className={`relative h-full w-full cursor-pointer text-left transition-transform duration-500 [transform-style:preserve-3d] ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  <article className="absolute inset-0 flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm [backface-visibility:hidden] sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex size-10 items-center justify-center rounded-xl border ${tones[index]}`}
                      >
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-base font-semibold tracking-tight text-zinc-950">
                      {step.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600">
                      {step.description}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-zinc-950">
                      Ver habilidades
                      <span aria-hidden>→</span>
                    </p>
                  </article>

                  <article className="absolute inset-0 flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex size-10 items-center justify-center rounded-xl border ${tones[index]}`}
                      >
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400">
                        Stack
                      </span>
                    </div>
                    <h3 className="mt-6 text-base font-semibold tracking-tight text-zinc-950">
                      {stack?.group ?? step.title}
                    </h3>
                    <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
                      {stack?.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-zinc-200/80 bg-zinc-100 px-2 py-1 font-mono text-xs text-zinc-700"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-zinc-950">
                      Volver
                      <span aria-hidden>←</span>
                    </p>
                  </article>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
