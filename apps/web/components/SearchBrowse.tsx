"use client";

import { useEffect, useRef, useState } from "react";
import type { Anime } from "@potato/types";
import { searchAnime } from "@potato/lib";
import AnimeGrid from "./AnimeGrid";

interface SearchBrowseProps {
  defaultAnime: Anime[];
}

export default function SearchBrowse({ defaultAnime }: SearchBrowseProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Anime[]>(defaultAnime);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults(defaultAnime);
      setError(null);
      return;
    }

    const timer = setTimeout(async () => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setError(null);

      try {
        const data = await searchAnime(query.trim(), 24, controller.signal);
        setResults(data);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError("Something went wrong. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [query, defaultAnime]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <label htmlFor="anime-search" className="sr-only">
          Search anime
        </label>
        <input
          id="anime-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search anime…"
          className="w-full max-w-xl rounded-xl border border-neutral-300 dark:border-neutral-700 bg-background px-4 py-3 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-potato"
          autoComplete="off"
        />
      </div>

      {isLoading && (
        <div className="flex justify-center py-16" aria-live="polite" aria-label="Loading results">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-potato border-t-transparent" />
        </div>
      )}

      {!isLoading && error && (
        <p className="text-center py-16 text-red-500" role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && <AnimeGrid anime={results} />}
    </div>
  );
}
