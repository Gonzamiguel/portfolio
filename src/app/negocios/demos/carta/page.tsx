import type { Metadata } from "next";
import { GastroAppMenu } from "@/components/negocios/GastroAppMenu";
import { gastroApp } from "@/data/gastroAppData";

export const metadata: Metadata = {
  title: `${gastroApp.name} · Carta QR`,
  description:
    "Carta QR de GastroApp: lo que ve el comensal en la mesa, y el panel para precios, stock y salón.",
};

export default function CartaDemoPage() {
  return <GastroAppMenu />;
}
