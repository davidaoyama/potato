import { fetchTopAiring } from "@potato/lib";
import SearchBrowse from "@/components/SearchBrowse";

export const metadata = {
  title: "Browse — Potato",
  description: "Search and discover anime",
};

export default async function BrowsePage() {
  const defaultAnime = await fetchTopAiring(24);

  return <SearchBrowse defaultAnime={defaultAnime} />;
}
