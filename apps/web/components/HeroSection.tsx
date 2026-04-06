import Image from "next/image";
import Link from "next/link";
import type { Anime } from "@potato/types";
import ScoreBadge from "./ScoreBadge";
import GenreBadge from "./GenreBadge";

interface HeroSectionProps {
  anime: Anime;
}

export default function HeroSection({ anime }: HeroSectionProps) {
  const poster =
    anime.images.webp?.large_image_url || anime.images.jpg.large_image_url;
  const title = anime.title_english || anime.title;

  return (
    <section className="relative w-full overflow-hidden bg-neutral-950 min-h-[420px] sm:min-h-[500px]">
      {/* Blurred backdrop */}
      <div className="absolute inset-0">
        <Image
          src={poster}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30 blur-sm scale-105"
          priority
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col sm:flex-row items-center gap-8">
        {/* Poster */}
        <div
          className="relative shrink-0 w-36 sm:w-48 rounded-xl overflow-hidden shadow-2xl"
          style={{ aspectRatio: "2/3" }}
        >
          <Image
            src={poster}
            alt={title}
            fill
            sizes="(max-width: 640px) 144px, 192px"
            className="object-cover"
            priority
          />
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4 text-white max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-potato">
            #1 Currently Airing
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            <ScoreBadge score={anime.score} />
            {anime.genres.slice(0, 3).map((g) => (
              <GenreBadge key={g.mal_id} name={g.name} />
            ))}
          </div>
          {anime.synopsis && (
            <p className="text-sm text-neutral-300 leading-relaxed line-clamp-3">
              {anime.synopsis}
            </p>
          )}
          <Link
            href={`/anime/${anime.mal_id}`}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-potato px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
          >
            View Details →
          </Link>
        </div>
      </div>
    </section>
  );
}
