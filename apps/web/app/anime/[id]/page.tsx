import Image from "next/image";
import { notFound } from "next/navigation";
import { fetchAnimeDetail } from "@potato/lib";
import ScoreBadge from "@/components/ScoreBadge";
import GenreBadge from "@/components/GenreBadge";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  try {
    const anime = await fetchAnimeDetail(Number(id));
    const title = anime.title_english || anime.title;
    return { title: `${title} — Potato` };
  } catch {
    return { title: "Anime — Potato" };
  }
}

export default async function AnimeDetailPage({ params }: PageProps) {
  const { id } = await params;
  let anime;
  try {
    anime = await fetchAnimeDetail(Number(id));
  } catch {
    notFound();
  }

  const poster =
    anime.images.webp?.large_image_url || anime.images.jpg.large_image_url;
  const title = anime.title_english || anime.title;
  const studio = anime.studios[0]?.name ?? "Unknown";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left column */}
        <aside className="shrink-0 w-full md:w-52">
          <div
            className="relative w-full rounded-xl overflow-hidden bg-neutral-200 dark:bg-neutral-800"
            style={{ aspectRatio: "2/3" }}
          >
            <Image
              src={poster}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 208px"
              className="object-cover"
              priority
            />
          </div>

          {/* Meta stats */}
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <ScoreBadge score={anime.score} />
              {anime.rank !== null && (
                <span className="text-neutral-500 dark:text-neutral-400">
                  Rank #{anime.rank}
                </span>
              )}
            </div>
            <MetaRow label="Episodes" value={anime.episodes?.toString() ?? "?"} />
            <MetaRow label="Status" value={anime.status} />
            <MetaRow label="Year" value={anime.year?.toString() ?? "Unknown"} />
            <MetaRow label="Studio" value={studio} />
            <MetaRow
              label="Members"
              value={anime.members.toLocaleString()}
            />
          </div>

          {/* Genres */}
          {anime.genres.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {anime.genres.map((g) => (
                <GenreBadge key={g.mal_id} name={g.name} />
              ))}
            </div>
          )}
        </aside>

        {/* Right column */}
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight text-foreground">
            {title}
          </h1>
          {anime.title_english && anime.title_english !== anime.title && (
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              {anime.title}
            </p>
          )}

          <h2 className="mt-6 mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
            Synopsis
          </h2>
          <p className="text-sm leading-relaxed text-foreground/80">
            {anime.synopsis ?? "No synopsis available."}
          </p>
        </div>
      </div>

      {/* Rating placeholder */}
      <div className="mt-12 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-700 p-8 text-center">
        <p className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
          Rating &amp; Ranking
        </p>
        <p className="mt-1 text-xs text-neutral-400 dark:text-neutral-600">
          Beli-style pairwise ranking coming soon
        </p>
      </div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2 text-sm">
      <span className="text-neutral-500 dark:text-neutral-400 shrink-0">
        {label}
      </span>
      <span className="font-medium text-foreground text-right">{value}</span>
    </div>
  );
}
