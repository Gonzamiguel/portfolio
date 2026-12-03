import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { whatsAppHref } from "@/data/negociosData";

const variants = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-zinc-800",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50",
  nav: "inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-3 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-zinc-800",
  fab: "fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-zinc-800",
} as const;

export function WhatsAppLink({
  message,
  children,
  variant = "primary",
  className = "",
  label,
}: {
  message: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={whatsAppHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${variants[variant]} ${className}`.trim()}
    >
      <WhatsAppIcon className="size-4 text-emerald-400" />
      {children}
    </a>
  );
}
