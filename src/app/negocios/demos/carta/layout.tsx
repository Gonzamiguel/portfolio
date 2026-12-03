import { Fraunces } from "next/font/google";
import type { ReactNode } from "react";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-ga-display",
  display: "swap",
});

export default function CartaLayout({ children }: { children: ReactNode }) {
  return <div className={`${fraunces.variable} h-full`}>{children}</div>;
}
