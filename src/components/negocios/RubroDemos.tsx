"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { rubros, type RubroId, type RubroLiveDemo } from "@/data/negociosData";

export function RubroDemo({ rubroId }: { rubroId: RubroId }) {
  const rubro = rubros.find((item) => item.id === rubroId);
  if (rubro?.liveDemo?.preview) {
    return <ProductPreview demo={rubro.liveDemo} />;
  }

  switch (rubroId) {
    case "comercio":
      return <ComercioDemo />;
    case "inmobiliario":
      return <InmobiliariaDemo />;
    case "servicios":
      return <ServiciosDemo />;
    default:
      return null;
  }
}

function ProductPreview({ demo }: { demo: RubroLiveDemo }) {
  const image = (
    <figure className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-all duration-200 hover:border-zinc-300">
      <Image
        src={demo.preview.src}
        alt={demo.preview.alt}
        width={1440}
        height={900}
        className="aspect-[16/10] h-auto w-full object-cover object-top"
        sizes="(min-width: 768px) 420px, 100vw"
        priority
      />
      <figcaption className="border-t border-zinc-200 px-3 py-2 font-mono text-[11px] text-zinc-400">
        {demo.preview.caption} · Abrir ↗
      </figcaption>
    </figure>
  );

  if (demo.external) {
    return (
      <a
        href={demo.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {image}
      </a>
    );
  }

  return (
    <Link href={demo.href} className="block">
      {image}
    </Link>
  );
}

const initialStock = [
  { id: "jean", name: "Jean slim 32", stock: 8 },
  { id: "remera", name: "Remera oversize", stock: 3 },
  { id: "campera", name: "Campera denim", stock: 1 },
];

function ComercioDemo() {
  const [items, setItems] = useState(initialStock);

  function sell(id: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === id && item.stock > 0
          ? { ...item, stock: item.stock - 1 }
          : item,
      ),
    );
  }

  return (
    <DemoShell title="Stock del local" badge="Al día">
      <p className="text-xs text-zinc-500">
        Probá: descontá una venta y mirá cómo baja el stock.
      </p>
      <div className="space-y-2">
        {items.map((item) => {
          const low = item.stock <= 2;
          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-zinc-100 bg-zinc-50 px-2.5 py-2"
            >
              <div>
                <p className="text-xs font-medium text-zinc-950">{item.name}</p>
                <p
                  className={`font-mono text-[11px] ${
                    item.stock === 0
                      ? "text-red-700"
                      : low
                        ? "text-amber-700"
                        : "text-emerald-700"
                  }`}
                >
                  {item.stock === 0
                    ? "Sin stock"
                    : low
                      ? `Alerta · ${item.stock} u.`
                      : `${item.stock} u.`}
                </p>
              </div>
              <button
                type="button"
                disabled={item.stock === 0}
                onClick={() => sell(item.id)}
                className="rounded-md border border-zinc-200 bg-white px-2 py-1 font-mono text-[11px] text-zinc-800 transition-all duration-200 hover:border-zinc-300 disabled:opacity-40"
              >
                Descontar venta
              </button>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => setItems(initialStock)}
        className="text-[11px] text-zinc-500 transition-colors duration-200 hover:text-zinc-950"
      >
        Restablecer stock
      </button>
    </DemoShell>
  );
}

const listings = [
  { id: "1", title: "Depto 2 amb. · Capital", op: "Alquiler", extra: "$420.000" },
  { id: "2", title: "Casa 3 dorm. · Rivadavia", op: "Venta", extra: "USD 118.000" },
  { id: "3", title: "Lote 360 m² · Santa Lucía", op: "Venta", extra: "USD 28.000" },
  { id: "4", title: "Oficina · Centro", op: "Alquiler", extra: "$280.000" },
] as const;

function InmobiliariaDemo() {
  const [filter, setFilter] = useState<"Todas" | "Venta" | "Alquiler">("Todas");
  const [lead, setLead] = useState<string | null>(null);
  const visible =
    filter === "Todas"
      ? listings
      : listings.filter((item) => item.op === filter);

  return (
    <DemoShell title="Cartera" badge="Consultas">
      <p className="text-xs text-zinc-500">
        Probá: filtrá venta o alquiler y pedí una consulta.
      </p>
      <div className="flex flex-wrap gap-1.5">
        {(["Todas", "Venta", "Alquiler"] as const).map((op) => (
          <button
            key={op}
            type="button"
            onClick={() => setFilter(op)}
            className={`rounded-full border px-2.5 py-1 text-[11px] transition-all duration-200 ${
              filter === op
                ? "border-zinc-900 bg-zinc-900 text-white"
                : "border-zinc-200 bg-white text-zinc-600"
            }`}
          >
            {op}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {visible.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 rounded-lg border border-zinc-100 bg-zinc-50 px-2.5 py-2"
          >
            <div>
              <p className="text-xs font-medium text-zinc-950">{item.title}</p>
              <p className="font-mono text-[11px] text-zinc-500">
                {item.op} · {item.extra}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLead(item.title)}
              className="rounded-md border border-zinc-200 bg-white px-2 py-1 font-mono text-[11px] text-zinc-800 transition-all duration-200 hover:border-zinc-300"
            >
              Consultar
            </button>
          </div>
        ))}
      </div>
      {lead ? (
        <p className="text-xs text-emerald-700">
          Consulta de {lead}. El aviso sale por WhatsApp.
        </p>
      ) : null}
    </DemoShell>
  );
}

const slots = ["09:00", "10:30", "12:00", "16:00", "17:30"];

function ServiciosDemo() {
  const [booked, setBooked] = useState<string | null>(null);
  const [taken, setTaken] = useState<string[]>(["12:00"]);

  return (
    <DemoShell title="Agenda" badge="Turnos">
      <p className="text-xs text-zinc-500">
        Probá: reservá un horario que esté libre.
      </p>
      <div className="flex flex-wrap gap-2">
        {slots.map((slot) => {
          const busy = taken.includes(slot);
          const selected = booked === slot;
          return (
            <button
              key={slot}
              type="button"
              disabled={busy}
              onClick={() => {
                setBooked(slot);
                setTaken((current) =>
                  current.includes(slot) ? current : [...current, slot],
                );
              }}
              className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-all duration-200 ${
                busy
                  ? "border-zinc-100 bg-zinc-100 text-zinc-400"
                  : selected
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300"
              }`}
            >
              {busy ? `${slot} · ocupado` : slot}
            </button>
          );
        })}
      </div>
      {booked ? (
        <p className="text-xs text-emerald-700">
          Turno {booked} confirmado. El aviso sale por WhatsApp.
        </p>
      ) : null}
    </DemoShell>
  );
}

function DemoShell({
  title,
  badge,
  children,
}: {
  title: string;
  badge: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-3">
        <p className="text-sm font-semibold text-zinc-950">{title}</p>
        <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] text-emerald-700">
          {badge}
        </span>
      </div>
      {children}
    </div>
  );
}
