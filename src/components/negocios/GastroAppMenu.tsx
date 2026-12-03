"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Banknote,
  Clock,
  LayoutGrid,
  MapPin,
  Minus,
  Package,
  Plus,
  UtensilsCrossed,
} from "lucide-react";
import { WhatsAppLink } from "@/components/negocios/WhatsAppLink";
import {
  gastroApp,
  salonTables as initialTables,
  type GastroItem,
  type GastroSection,
  type SalonTable,
  type TableStatus,
} from "@/data/gastroAppData";

type Mode = "carta" | "local";
type LocalTab = "precios" | "stock" | "salon";

const allItems = gastroApp.sections.flatMap((section) => section.items);

const statusLabel: Record<TableStatus, string> = {
  libre: "Libre",
  ocupada: "Ocupada",
  cuenta: "Cuenta",
};

const nextStatus: Record<TableStatus, TableStatus> = {
  libre: "ocupada",
  ocupada: "cuenta",
  cuenta: "libre",
};

export function GastroAppMenu() {
  const [mode, setMode] = useState<Mode>("carta");
  const [localTab, setLocalTab] = useState<LocalTab>("precios");
  const [activeCat, setActiveCat] = useState(gastroApp.sections[0].id);
  const [prices, setPrices] = useState<Record<string, number>>(() =>
    Object.fromEntries(allItems.map((item) => [item.id, item.price])),
  );
  const [stock, setStock] = useState<Record<string, number>>(() =>
    Object.fromEntries(allItems.map((item) => [item.id, item.stock])),
  );
  const [tables, setTables] = useState<SalonTable[]>(initialTables);

  useEffect(() => {
    if (mode !== "carta") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.getAttribute("data-cat");
        if (id) setActiveCat(id);
      },
      { rootMargin: "-140px 0px -45% 0px", threshold: [0.15, 0.4] },
    );
    const nodes = document.querySelectorAll("[data-cat]");
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [mode]);

  function goToCategory(id: string) {
    setActiveCat(id);
    document
      .getElementById(`cat-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function bumpPrice(id: string, delta: number) {
    setPrices((current) => ({
      ...current,
      [id]: Math.max(0, (current[id] ?? 0) + delta),
    }));
  }

  function bumpStock(id: string, delta: number) {
    setStock((current) => ({
      ...current,
      [id]: Math.max(0, (current[id] ?? 0) + delta),
    }));
  }

  function cycleTable(id: number) {
    setTables((current) =>
      current.map((table) =>
        table.id === id
          ? { ...table, status: nextStatus[table.status] }
          : table,
      ),
    );
  }

  const occupied = tables.filter((table) => table.status !== "libre").length;

  return (
    <div className="gastro-app min-h-full">
      <div className="no-print border-b border-zinc-200 bg-zinc-50 text-zinc-600">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <Link
            href="/negocios#rubros"
            className="font-mono text-xs text-zinc-500 transition-colors duration-200 hover:text-zinc-950"
          >
            ← Volver
          </Link>
          <div className="inline-flex rounded-lg bg-zinc-200/80 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setMode("carta")}
              className={`rounded-md px-2.5 py-1 font-medium transition-all duration-200 ${
                mode === "carta"
                  ? "bg-white text-zinc-950 shadow-sm"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              Carta QR
            </button>
            <button
              type="button"
              onClick={() => setMode("local")}
              className={`rounded-md px-2.5 py-1 font-medium transition-all duration-200 ${
                mode === "local"
                  ? "bg-white text-zinc-950 shadow-sm"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              El local
            </button>
          </div>
        </div>
      </div>

      {mode === "carta" ? (
        <GuestCarta
          prices={prices}
          stock={stock}
          activeCat={activeCat}
          onCategory={goToCategory}
          onOpenLocal={() => setMode("local")}
        />
      ) : (
        <LocalPanel
          prices={prices}
          stock={stock}
          tables={tables}
          occupied={occupied}
          tab={localTab}
          onTab={setLocalTab}
          onBumpPrice={bumpPrice}
          onBumpStock={bumpStock}
          onCycleTable={cycleTable}
          onOpenCarta={() => setMode("carta")}
        />
      )}

      <footer className="no-print border-t border-zinc-200 bg-zinc-50 px-4 py-8 text-zinc-700 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-600">
            La carta es para mirar. El pedido lo toma el mozo. Precios, stock y
            salón los manejás vos.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <WhatsAppLink message="Hola Gonzalo, vi GastroApp y quiero una carta QR con gestión de precios, stock y salón. ¿Podemos charlar?">
              Quiero esto para mi local
            </WhatsAppLink>
            <Link
              href="/negocios#rubros"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50"
            >
              Ver otras soluciones
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function GuestCarta({
  prices,
  stock,
  activeCat,
  onCategory,
  onOpenLocal,
}: {
  prices: Record<string, number>;
  stock: Record<string, number>;
  activeCat: string;
  onCategory: (id: string) => void;
  onOpenLocal: () => void;
}) {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[var(--ga-line)] bg-[var(--ga-paper)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <BrandMark />
          <div className="shrink-0 rounded-full border border-[var(--ga-line)] bg-[var(--ga-cream)] px-3 py-1 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ga-muted)]">
              Mesa
            </p>
            <p className="font-display text-base font-semibold leading-none">
              {gastroApp.table}
            </p>
          </div>
        </div>
      </header>

      <div className="relative h-44 overflow-hidden sm:h-56 lg:h-72">
        <Image
          src={gastroApp.hero}
          alt={`${gastroApp.name} · el salón`}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ga-espresso)]/80 via-[var(--ga-espresso)]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-5 sm:px-6 lg:px-8">
          <p className="font-display text-2xl font-semibold text-[var(--ga-paper)] sm:text-3xl lg:text-4xl">
            Carta de la casa
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--ga-paper)]/85">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden />
              {gastroApp.place}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden />
              {gastroApp.hours}
            </span>
          </div>
        </div>
      </div>

      <div className="sticky top-[57px] z-20 border-b border-[var(--ga-line)] bg-[var(--ga-paper)] lg:hidden">
        <nav
          className="flex gap-2 overflow-x-auto px-4 py-2.5"
          aria-label="Categorías"
        >
          {gastroApp.sections.map((section) => (
            <CategoryChip
              key={section.id}
              section={section}
              active={activeCat === section.id}
              onClick={() => onCategory(section.id)}
            />
          ))}
        </nav>
      </div>

      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[200px_minmax(0,1fr)_260px] lg:gap-10 lg:px-8 lg:py-10">
        <aside className="hidden lg:sticky lg:top-24 lg:block">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ga-muted)]">
            Categorías
          </p>
          <nav className="mt-3 space-y-1" aria-label="Categorías">
            {gastroApp.sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => onCategory(section.id)}
                className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors duration-200 ${
                  activeCat === section.id
                    ? "bg-[var(--ga-espresso)] text-[var(--ga-paper)]"
                    : "text-[var(--ga-ink)] hover:bg-[var(--ga-paper)]"
                }`}
              >
                {section.title}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 space-y-10">
          {gastroApp.sections.map((section) => (
            <section
              key={section.id}
              id={`cat-${section.id}`}
              data-cat={section.id}
              className="scroll-mt-32 lg:scroll-mt-24"
            >
              <div className="mb-4">
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--ga-muted)]">
                  {section.blurb}
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {section.items.map((item) => (
                  <li key={item.id}>
                    <ProductCard
                      item={item}
                      price={prices[item.id] ?? item.price}
                      soldOut={(stock[item.id] ?? 0) <= 0}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </main>

        <aside className="hidden lg:sticky lg:top-24 lg:block">
          <div className="rounded-2xl border border-[var(--ga-line)] bg-[var(--ga-paper)] p-4">
            <p className="font-display text-lg font-semibold">Mesa {gastroApp.table}</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ga-muted)]">
              Esta es la carta. El pedido se lo decís al mozo.
            </p>
            <button
              type="button"
              onClick={onOpenLocal}
              className="mt-4 w-full rounded-xl border border-[var(--ga-line)] bg-[var(--ga-cream)] px-3 py-2 text-sm font-medium text-[var(--ga-espresso)] transition-colors duration-200 hover:border-[var(--ga-espresso)]"
            >
              Ver el panel del local
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

function LocalPanel({
  prices,
  stock,
  tables,
  occupied,
  tab,
  onTab,
  onBumpPrice,
  onBumpStock,
  onCycleTable,
  onOpenCarta,
}: {
  prices: Record<string, number>;
  stock: Record<string, number>;
  tables: SalonTable[];
  occupied: number;
  tab: LocalTab;
  onTab: (tab: LocalTab) => void;
  onBumpPrice: (id: string, delta: number) => void;
  onBumpStock: (id: string, delta: number) => void;
  onCycleTable: (id: number) => void;
  onOpenCarta: () => void;
}) {
  const lowStock = useMemo(
    () => allItems.filter((item) => (stock[item.id] ?? 0) <= 4).length,
    [stock],
  );

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[var(--ga-line)] bg-[var(--ga-paper)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <BrandMark subtitle="Panel del local" />
          <button
            type="button"
            onClick={onOpenCarta}
            className="rounded-full border border-[var(--ga-line)] bg-[var(--ga-cream)] px-3 py-1.5 text-xs font-medium text-[var(--ga-espresso)]"
          >
            Ver carta QR
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat label="Mesas ocupadas" value={`${occupied}/${tables.length}`} />
          <Stat label="Alertas de stock" value={String(lowStock)} />
          <Stat label="Platos en carta" value={String(allItems.length)} />
        </div>

        <div className="mt-6 inline-flex rounded-lg border border-[var(--ga-line)] bg-[var(--ga-paper)] p-0.5 text-sm">
          {(
            [
              { id: "precios", label: "Precios", icon: Banknote },
              { id: "stock", label: "Stock", icon: Package },
              { id: "salon", label: "Salón", icon: LayoutGrid },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors duration-200 ${
                tab === item.id
                  ? "bg-[var(--ga-espresso)] text-[var(--ga-paper)]"
                  : "text-[var(--ga-ink)]"
              }`}
            >
              <item.icon className="size-3.5" aria-hidden />
              {item.label}
            </button>
          ))}
        </div>

        {tab === "precios" ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--ga-line)] bg-[var(--ga-paper)]">
            <p className="border-b border-[var(--ga-line)] px-4 py-3 text-sm text-[var(--ga-muted)]">
              Cambiá un precio. Se actualiza en la carta del QR.
            </p>
            <ul className="divide-y divide-[var(--ga-line)]">
              {allItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-[var(--ga-muted)]">
                      {item.detail}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onBumpPrice(item.id, -100)}
                      className="flex size-8 items-center justify-center rounded-full border border-[var(--ga-line)]"
                      aria-label={`Bajar precio de ${item.name}`}
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-20 text-right font-mono text-sm font-medium text-[var(--ga-terracotta)]">
                      ${formatPrice(prices[item.id] ?? item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBumpPrice(item.id, 100)}
                      className="flex size-8 items-center justify-center rounded-full border border-[var(--ga-line)] bg-[var(--ga-cream)]"
                      aria-label={`Subir precio de ${item.name}`}
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {tab === "stock" ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--ga-line)] bg-[var(--ga-paper)]">
            <p className="border-b border-[var(--ga-line)] px-4 py-3 text-sm text-[var(--ga-muted)]">
              Si llega a cero, en la carta se ve agotado.
            </p>
            <ul className="divide-y divide-[var(--ga-line)]">
              {allItems.map((item) => {
                const qty = stock[item.id] ?? 0;
                const tone =
                  qty === 0
                    ? "text-red-700"
                    : qty <= 4
                      ? "text-amber-700"
                      : "text-[var(--ga-olive)]";
                return (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <p className={`font-mono text-xs ${tone}`}>
                        {qty === 0
                          ? "Agotado · no se muestra como disponible"
                          : qty <= 4
                            ? `Quedan ${qty}`
                            : `${qty} u.`}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onBumpStock(item.id, -1)}
                        className="flex size-8 items-center justify-center rounded-full border border-[var(--ga-line)]"
                        aria-label={`Bajar stock de ${item.name}`}
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-sm">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onBumpStock(item.id, 1)}
                        className="flex size-8 items-center justify-center rounded-full border border-[var(--ga-line)] bg-[var(--ga-cream)]"
                        aria-label={`Sumar stock de ${item.name}`}
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        {tab === "salon" ? (
          <div className="mt-5">
            <p className="mb-4 text-sm text-[var(--ga-muted)]">
              Tocá una mesa para pasar de libre a ocupada, a cuenta, y otra vez
              libre.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {tables.map((table) => (
                <button
                  key={table.id}
                  type="button"
                  onClick={() => onCycleTable(table.id)}
                  className={`rounded-2xl border px-4 py-4 text-left transition-colors duration-200 ${
                    table.status === "libre"
                      ? "border-[var(--ga-line)] bg-[var(--ga-paper)]"
                      : table.status === "ocupada"
                        ? "border-emerald-200 bg-emerald-50"
                        : "border-amber-200 bg-amber-50"
                  }`}
                >
                  <p className="font-display text-lg font-semibold">
                    Mesa {table.id}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ga-muted)]">
                    {table.seats === 1 ? "Barra" : `${table.seats} cubiertos`}
                  </p>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                    {statusLabel[table.status]}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}

function BrandMark({ subtitle }: { subtitle?: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-[var(--ga-espresso)] text-[var(--ga-paper)]">
        <UtensilsCrossed className="size-4" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="font-display text-lg font-semibold leading-none tracking-tight">
          {gastroApp.name}
        </p>
        <p className="mt-0.5 truncate text-[11px] text-[var(--ga-muted)]">
          {subtitle ?? gastroApp.tagline}
        </p>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[var(--ga-line)] bg-[var(--ga-paper)] px-4 py-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ga-muted)]">
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-semibold">{value}</p>
    </div>
  );
}

function CategoryChip({
  section,
  active,
  onClick,
}: {
  section: GastroSection;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-200 ${
        active
          ? "border-[var(--ga-espresso)] bg-[var(--ga-espresso)] text-[var(--ga-paper)]"
          : "border-[var(--ga-line)] bg-[var(--ga-paper)] text-[var(--ga-ink)]"
      }`}
    >
      {section.title}
    </button>
  );
}

function ProductCard({
  item,
  price,
  soldOut,
}: {
  item: GastroItem;
  price: number;
  soldOut: boolean;
}) {
  return (
    <article
      className={`flex h-full gap-3 overflow-hidden rounded-2xl border border-[var(--ga-line)] bg-[var(--ga-paper)] p-3 sm:flex-col sm:p-0 ${
        soldOut ? "opacity-60" : ""
      }`}
    >
      <div className="relative size-24 shrink-0 overflow-hidden rounded-xl sm:aspect-[4/3] sm:size-auto sm:rounded-none">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 96px"
        />
        {soldOut ? (
          <span className="absolute inset-x-2 bottom-2 rounded-full bg-[var(--ga-espresso)]/90 px-2 py-0.5 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ga-paper)]">
            Agotado
          </span>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-1 flex-col sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium leading-snug text-[var(--ga-espresso)]">
            {item.name}
          </h3>
          <p className="shrink-0 font-mono text-sm font-medium text-[var(--ga-terracotta)]">
            {soldOut ? "—" : `$${formatPrice(price)}`}
          </p>
        </div>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--ga-muted)] sm:text-sm">
          {item.detail}
        </p>
        {item.tags?.length ? (
          <div className="mt-2 flex flex-wrap gap-1">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[var(--ga-cream)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ga-olive)]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

function formatPrice(value: number) {
  return value.toLocaleString("es-AR");
}
