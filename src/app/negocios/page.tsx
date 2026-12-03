import type { Metadata } from "next";
import { NegociosLanding } from "@/components/negocios/NegociosLanding";

export const metadata: Metadata = {
  title: "Soluciones para negocios",
  description:
    "Webs, sistemas y herramientas a medida para cualquier rubro. Si te lo imaginás para tu negocio, lo podemos crear. Lo charlamos por WhatsApp.",
};

export default function NegociosPage() {
  return <NegociosLanding />;
}
