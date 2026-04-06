import type { Anime, JikanDetailResponse, JikanListResponse } from "@potato/types";

const BASE_URL = "https://api.jikan.moe/v4";

async function jikanFetch<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { signal });
  if (!res.ok) {
    throw new Error(`Jikan API error: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchTopAiring(limit = 12): Promise<Anime[]> {
  const data = await jikanFetch<JikanListResponse>(
    `/top/anime?filter=airing&limit=${limit}`
  );
  return data.data;
}

export async function searchAnime(
  query: string,
  limit = 24,
  signal?: AbortSignal
): Promise<Anime[]> {
  const data = await jikanFetch<JikanListResponse>(
    `/anime?q=${encodeURIComponent(query)}&limit=${limit}&sfw=true`,
    signal
  );
  return data.data;
}

export async function fetchAnimeDetail(id: number): Promise<Anime> {
  const data = await jikanFetch<JikanDetailResponse>(`/anime/${id}/full`);
  return data.data;
}
