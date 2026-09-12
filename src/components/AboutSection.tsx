import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutCopy, techStacks } from "@/data/portfolioData";

const groupTone = [
  "text-sky-700",
  "text-emerald-700",
  "text-zinc-600",
] as const;

export function AboutSection() {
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

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {techStacks.map((stack, index) => (
            <article
              key={stack.group}
              className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-zinc-300"
            >
              <h3
                className={`font-mono text-[11px] uppercase tracking-[0.14em] ${groupTone[index]}`}
              >
                {stack.group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stack.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-zinc-200/80 bg-zinc-100 px-2 py-1 font-mono text-xs text-zinc-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
