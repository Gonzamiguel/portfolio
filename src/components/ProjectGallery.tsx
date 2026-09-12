import Image from "next/image";
import type { ProjectShot } from "@/data/portfolioData";

export function ProjectGallery({ shots }: { shots: ProjectShot[] }) {
  if (shots.length === 0) return null;

  const [hero, ...rest] = shots;

  return (
    <figure className="mt-8 space-y-3">
      <Shot shot={hero} featured />
      {rest.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {rest.map((shot) => (
            <Shot key={shot.src} shot={shot} />
          ))}
        </div>
      ) : null}
    </figure>
  );
}

function Shot({ shot, featured = false }: { shot: ProjectShot; featured?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <Image
        src={shot.src}
        alt={shot.alt}
        width={featured ? 1440 : 720}
        height={featured ? 900 : 450}
        className="h-auto w-full object-cover object-top"
        sizes={featured ? "(min-width: 768px) 672px, 100vw" : "(min-width: 768px) 328px, 100vw"}
        priority={featured}
      />
      {shot.caption ? (
        <figcaption className="border-t border-zinc-200 px-3 py-2 font-mono text-[11px] text-zinc-400">
          {shot.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
