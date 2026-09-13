import {
  projectAuthorshipLabel,
  type ProjectAuthorship,
} from "@/data/portfolioData";

export function AuthorshipBadge({
  authorship,
}: {
  authorship: ProjectAuthorship;
}) {
  const tone =
    authorship === "own-product"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : authorship === "case-study"
        ? "border-sky-200 bg-sky-50 text-sky-800"
        : "border-zinc-200 bg-zinc-100 text-zinc-600";

  return (
    <span
      className={`inline-flex shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] ${tone}`}
    >
      {projectAuthorshipLabel[authorship]}
    </span>
  );
}
