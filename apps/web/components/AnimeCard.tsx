import Image from "next/image";
import Link from "next/link";
import type { Anime } from "@potato/types";
import ScoreBadge from "./ScoreBadge";

interface AnimeCardProps {
  anime: Anime;
}

export default function AnimeCard({ anime }: AnimeCardProps) {
  const poster =
    anime.images.webp?.large_image_url || anime.images.jpg.large_image_url;
  const title = anime.title_english || anime.title;

  return (
    <Link
      href={`/anime/${anime.mal_id}`}
      className="group block"
      aria-label={title}
    >
      <div className="relative w-full overflow-hidden rounded-lg bg-neutral-200 dark:bg-neutral-800 transition-transform duration-200 group-hover:scale-[1.02]" style={{ aspectRatio: "2/3" }}>
        <Image
          src={poster}
          alt={title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
          className="object-cover"
        />
        <div className="absolute top-2 right-2">
          <ScoreBadge score={anime.score} />
        </div>
      </div>
      <p className="mt-2 text-sm font-medium leading-tight line-clamp-2 text-foreground">
        {title}
      </p>
    </Link>
  );
}
