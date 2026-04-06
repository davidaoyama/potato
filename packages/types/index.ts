export interface AnimeImage {
  image_url: string;
  large_image_url: string;
}

export interface Anime {
  mal_id: number;
  title: string;
  title_english: string | null;
  images: {
    jpg: AnimeImage;
    webp: AnimeImage;
  };
  score: number | null;
  rank: number | null;
  members: number;
  episodes: number | null;
  status: string;
  year: number | null;
  synopsis: string | null;
  genres: Array<{ mal_id: number; name: string }>;
  studios: Array<{ mal_id: number; name: string }>;
  aired: {
    from: string | null;
    to: string | null;
    string: string;
  };
}

export interface JikanListResponse {
  data: Anime[];
}

export interface JikanDetailResponse {
  data: Anime;
}
