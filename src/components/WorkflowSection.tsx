import { Database, LineChart, PanelsTopLeft } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { workflowSteps } from "@/data/portfolioData";

const icons = [LineChart, Database, PanelsTopLeft] as const;
const tones = [
  "border-sky-200 bg-sky-50 text-sky-800",
  "border-zinc-200 bg-zinc-100 text-zinc-700",
  "border-emerald-200 bg-emerald-50 text-emerald-800",
] as const;

export function WorkflowSection() {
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
          description="El mismo hilo recorre el dato, el backend y la interfaz. Cada etapa deja un contrato que la siguiente puede operar."
        />
        <h2 id="metodologia-heading" className="sr-only">
          Metodología
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {workflowSteps.map((step, index) => {
            const Icon = icons[index];
            return (
              <article
                key={step.id}
                className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-zinc-300 sm:p-8"
              >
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
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
