import type { Anime } from "@potato/types";
import AnimeCard from "./AnimeCard";

interface AnimeGridProps {
  anime: Anime[];
}

export default function AnimeGrid({ anime }: AnimeGridProps) {
  if (anime.length === 0) {
    return (
      <p className="col-span-full text-center py-16 text-neutral-500 dark:text-neutral-400">
        No anime found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {anime.map((item) => (
        <AnimeCard key={item.mal_id} anime={item} />
      ))}
    </div>
  );
}
