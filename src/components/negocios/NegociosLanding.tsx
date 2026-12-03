"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Coffee,
  GraduationCap,
  Store,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RubroDemo } from "@/components/negocios/RubroDemos";
import { WhatsAppLink } from "@/components/negocios/WhatsAppLink";
import { siteConfig } from "@/data/portfolioData";
import {
  OTHER_RUBRO,
  alcanceCards,
  consultationNeeds,
  DEFAULT_WA_GREETING,
  featuredProjects,
  procesoSteps,
  rubros,
  type RubroId,
} from "@/data/negociosData";

const rubroIcons = {
  gastro: Coffee,
  comercio: Store,
  inmobiliario: Building2,
  educacion: GraduationCap,
  servicios: Briefcase,
} as const;

const heroTabs = [
  { id: "web", label: "Presencia" },
  { id: "sistema", label: "Gestión" },
  { id: "auto", label: "A medida" },
] as const;

type HeroTab = (typeof heroTabs)[number]["id"];

export function NegociosLanding() {
  const [heroTab, setHeroTab] = useState<HeroTab>("web");
  const [rubroId, setRubroId] = useState<RubroId>("gastro");
  const [consultaRubro, setConsultaRubro] = useState(rubros[0].selectValue);
  const [needId, setNeedId] = useState<(typeof consultationNeeds)[number]["id"]>(
    "web",
  );
  const [businessName, setBusinessName] = useState("");
  const [copied, setCopied] = useState(false);

  const rubro = rubros.find((item) => item.id === rubroId) ?? rubros[0];
  const need =
    consultationNeeds.find((item) => item.id === needId) ?? consultationNeeds[0];
  const message = buildConsultaMessage(
    consultaRubro,
    need.topic,
    businessName,
  );

  function selectRubro(id: RubroId) {
    const next = rubros.find((item) => item.id === id) ?? rubros[0];
    setRubroId(next.id);
    setConsultaRubro(next.selectValue);
  }

  async function copyMessage() {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div id="top" className="min-h-full bg-zinc-50">
      <header className="sticky top-0 z-50 h-14 border-b border-zinc-200 bg-zinc-50/80 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href="/"
              className="truncate text-sm font-semibold tracking-tight text-zinc-950"
            >
              {siteConfig.name}
            </Link>
            <span className="hidden rounded-full border border-zinc-200/80 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700 sm:inline-flex">
              Soluciones para negocios
            </span>
          </div>
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Secciones"
          >
            {[
              { href: "#alcance", label: "Alcance" },
              { href: "#proyectos", label: "Proyectos" },
              { href: "#rubros", label: "Rubros" },
              { href: "#proceso", label: "Cómo trabajo" },
              { href: "#contacto", label: "Contacto" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-2.5 py-1.5 text-sm text-zinc-600 transition-all duration-200 hover:text-zinc-950"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/"
              className="rounded-lg px-2.5 py-1.5 font-mono text-xs text-zinc-500 transition-all duration-200 hover:text-zinc-950"
            >
              ← Perfil técnico
            </Link>
          </nav>
          <WhatsAppLink message={DEFAULT_WA_GREETING} variant="nav">
            WhatsApp
          </WhatsAppLink>
        </div>
      </header>

      <main>
        <section className="border-b border-zinc-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 font-mono text-[12px] text-zinc-600">
                  <span className="relative flex size-2" aria-hidden>
                    <span className="live-dot absolute inline-flex size-full rounded-full bg-emerald-600/50" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
                  </span>
                  Webs · Sistemas · A medida
                </p>
                <h1 className="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                  Si te lo imaginás para tu negocio, lo podemos crear.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600">
                  Una web, un sistema, un panel o una herramienta que todavía no
                  tiene nombre. Café, inmobiliaria, colegio, oficio o lo que sea
                  tu rubro: se diseña a cómo laburás, no al revés.
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <WhatsAppLink message={DEFAULT_WA_GREETING}>
                    Escribime por WhatsApp
                  </WhatsAppLink>
                  <a
                    href="#rubros"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    Ver ejemplos por rubro
                  </a>
                </div>
                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-200 pt-6 text-sm">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                      Enfoque
                    </p>
                    <p className="mt-1 font-medium text-zinc-950">A tu rubro</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                      Uso
                    </p>
                    <p className="mt-1 font-medium text-zinc-950">
                      Lo usa el equipo
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                      Plazo
                    </p>
                    <p className="mt-1 font-medium text-zinc-950">En semanas</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 shadow-sm sm:p-5">
                  <div className="mb-4 flex items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                      Qué incluye
                    </span>
                    <div className="inline-flex rounded-lg bg-zinc-200/70 p-0.5 text-xs">
                      {heroTabs.map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setHeroTab(tab.id)}
                          className={`rounded-md px-2.5 py-1 font-medium transition-all duration-200 ${
                            heroTab === tab.id
                              ? "bg-white text-zinc-950 shadow-sm"
                              : "text-zinc-600 hover:text-zinc-950"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <HeroCapability tab={heroTab} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="alcance" className="scroll-mt-14 border-b border-zinc-200">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="01 · Alcance"
              title="No vendo un paquete. Construyo lo que hace falta."
              description="Una web, un sistema, o algo que todavía no encaja en una lista. Por separado o juntos. El límite es el problema de tu negocio."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {alcanceCards.map((card) => (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-zinc-300"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-mono text-xs text-zinc-400">
                        {card.id}
                      </span>
                      <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-zinc-950">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {card.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-4 text-sm text-zinc-700">
                      {card.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="text-emerald-700">✓</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-zinc-100 pt-4">
                    <WhatsAppLink
                      message={card.waMessage}
                      variant="secondary"
                      className="w-full"
                    >
                      {card.cta}
                    </WhatsAppLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="proyectos"
          className="scroll-mt-14 border-b border-zinc-200 bg-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="02 · En la calle"
              title="Proyectos que ya están online."
              description="Un municipio, un campus para colegios y un estudio de sitios. Tocá la captura y entrá."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {featuredProjects.map((project) => (
                <a
                  key={project.id}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-all duration-200 hover:border-zinc-300"
                >
                  <figure className="overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      width={1440}
                      height={900}
                      className="aspect-[16/10] h-auto w-full object-cover object-top"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                    <figcaption className="border-t border-zinc-200 px-3 py-2 font-mono text-[11px] text-zinc-400">
                      {project.caption} · Abrir ↗
                    </figcaption>
                  </figure>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="w-fit rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700">
                      {project.badge}
                    </span>
                    <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-950 group-hover:text-zinc-700">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {project.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section
          id="rubros"
          className="scroll-mt-14 border-b border-zinc-200"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="03 · Rubros"
              title="Elegí tu actividad y probá cómo se siente."
              description="Algunos ejemplos para tocar. Si tu rubro no está, igual se puede armar: partimos de cómo laburás vos."
            />
            <div
              className="mt-8 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Rubros de negocio"
            >
              {rubros.map((item) => {
                const Icon = rubroIcons[item.id];
                const selected = rubroId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => selectRubro(item.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-all duration-200 ${
                      selected
                        ? "border-zinc-900 bg-zinc-900 text-white"
                        : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"
                    }`}
                  >
                    <Icon className="size-3.5" aria-hidden />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8">
              <div className="grid items-start gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <span className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-600">
                      {rubro.label}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
                      {rubro.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                      {rubro.description}
                    </p>
                    <p className="mt-3 text-sm font-medium text-zinc-950">
                      {rubro.tryHint}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {rubro.deliverables.map((item, index) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-3.5 rounded-xl border border-zinc-200 bg-white p-4"
                      >
                        <span className="mt-0.5 font-mono text-xs text-zinc-400">
                          0{index + 1}
                        </span>
                        <div>
                          <h4 className="text-sm font-semibold text-zinc-950">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-5">
                  <RubroDemo rubroId={rubro.id} />
                  <WhatsAppLink message={rubro.waMessage} className="w-full">
                    {rubro.ctaText}
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="proceso"
          className="scroll-mt-14 border-b border-zinc-200 bg-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="04 · Cómo trabajo"
              title="Una charla, una vista previa, y a usarlo."
              description="El detalle técnico está en el perfil. Acá el trabajo es el mismo: lo ves, lo charlamos, y queda para usar."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {procesoSteps.map((step) => (
                <div
                  key={step.id}
                  className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <span className="font-mono text-xs text-zinc-400">
                    {step.id}
                  </span>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-zinc-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="scroll-mt-14 bg-white">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm sm:p-10">
              <div className="mx-auto max-w-xl text-center">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700">
                  05 · WhatsApp
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                  Armá el mensaje y escribime.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  Rubro, qué necesitás y el nombre del negocio. Respondo en el
                  día, con una idea de alcance. Sin compromiso.
                </p>
              </div>

              <div className="mt-8">
                <label
                  htmlFor="builder-rubro"
                  className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-zinc-400"
                >
                  1. Tu rubro
                </label>
                <select
                  id="builder-rubro"
                  value={consultaRubro}
                  onChange={(event) => {
                    const value = event.target.value;
                    setConsultaRubro(value);
                    const match = rubros.find(
                      (item) => item.selectValue === value,
                    );
                    if (match) setRubroId(match.id);
                  }}
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
                >
                  {rubros.map((item) => (
                    <option key={item.id} value={item.selectValue}>
                      {item.label}
                    </option>
                  ))}
                  <option value={OTHER_RUBRO}>{OTHER_RUBRO}</option>
                </select>
              </div>

              <div className="mt-5">
                <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                  2. Qué necesitás
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {consultationNeeds.map((item) => {
                    const selected = needId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setNeedId(item.id)}
                        className={`rounded-full border px-3.5 py-1.5 text-sm transition-all duration-200 ${
                          selected
                            ? "border-zinc-900 bg-zinc-900 text-white"
                            : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="business-name"
                  className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-zinc-400"
                >
                  3. Nombre del negocio (opcional)
                </label>
                <input
                  id="business-name"
                  value={businessName}
                  onChange={(event) => setBusinessName(event.target.value)}
                  placeholder="Ej: tu comercio, tu estudio, tu colegio…"
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
                />
              </div>

              <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-4">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                    Mensaje
                  </span>
                  <button
                    type="button"
                    onClick={() => void copyMessage()}
                    className="text-xs text-zinc-500 underline transition-colors duration-200 hover:text-zinc-950"
                  >
                    {copied ? "Copiado" : "Copiar"}
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-zinc-700">
                  {message}
                </p>
              </div>

              <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-center text-xs text-zinc-500 sm:text-left">
                  Directo a mi WhatsApp. Respondo en el día.
                </p>
                <WhatsAppLink message={message}>Enviar por WhatsApp</WhatsAppLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Soluciones para
            negocios.
          </p>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-zinc-950">
              Perfil técnico
            </Link>
            <a href="#top" className="hover:text-zinc-950">
              Arriba
            </a>
          </div>
        </div>
      </footer>

      <WhatsAppLink
        message={DEFAULT_WA_GREETING}
        variant="fab"
        label="Contactar por WhatsApp"
      >
        <span className="hidden sm:inline">WhatsApp</span>
      </WhatsAppLink>
    </div>
  );
}

function HeroCapability({ tab }: { tab: HeroTab }) {
  if (tab === "web") {
    return (
      <CapabilityCard
        title="Que te encuentren y te escriban"
        caption="Web · Catálogo · WhatsApp"
        rows={[
          ["Consulta", "1 toque"],
          ["En el celular", "Se entiende"],
          ["Tu marca", "Se ve"],
        ]}
        foot="La cara del negocio, para cualquier rubro."
      />
    );
  }
  if (tab === "sistema") {
    return (
      <CapabilityCard
        title="Que el equipo trabaje sobre lo mismo"
        caption="Stock · Turnos · Clientes · Lo que uses"
        rows={[
          ["Quién ve qué", "Por rol"],
          ["Registros", "Quedan"],
          ["Planillas sueltas", "Se cortan"],
        ]}
        foot="Un panel a cómo laburan, no al revés."
      />
    );
  }
  return (
    <CapabilityCard
      title="Si no está en la lista, se diseña"
      caption="Panel · Reserva · Campus · Lo que haga falta"
      rows={[
        ["Lo describís vos", "Se arma"],
        ["Un ejemplo genérico", "No alcanza"],
        ["Tu flujo", "Es el producto"],
      ]}
      foot="El límite es el problema. No un catálogo de módulos."
    />
  );
}

function CapabilityCard({
  title,
  caption,
  rows,
  foot,
}: {
  title: string;
  caption: string;
  rows: [string, string][];
  foot: string;
}) {
  return (
    <div className="space-y-3">
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4">
        <div className="border-b border-zinc-100 pb-2.5">
          <p className="text-sm font-semibold text-zinc-950">{title}</p>
          <p className="text-xs text-zinc-500">{caption}</p>
        </div>
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-lg bg-zinc-50 p-2 text-xs text-zinc-600"
          >
            <span>{label}</span>
            <span className="font-mono font-medium text-zinc-950">{value}</span>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-zinc-500">{foot}</p>
    </div>
  );
}

function buildConsultaMessage(
  rubro: string,
  need: string,
  businessName: string,
): string {
  const suffix = businessName.trim() ? ` (${businessName.trim()})` : "";
  return `Hola Gonzalo, te escribo desde tu web. Tengo un proyecto en ${rubro}${suffix} y me interesa ${need}. ¿Podemos charlar?`;
}
