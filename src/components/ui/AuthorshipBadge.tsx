import {
  projectAuthorshipLabel,
  type ProjectAuthorship,
} from "@/data/portfolioData";

export function AuthorshipBadge({
  authorship,
}: {
  authorship: ProjectAuthorship;
}) {
  const own = authorship === "own-product";

  return (
    <span
      className={`inline-flex shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] ${
        own
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-zinc-200 bg-zinc-100 text-zinc-600"
      }`}
    >
      {projectAuthorshipLabel[authorship]}
    </span>
  );
}
