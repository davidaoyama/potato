import { fetchTopAiring } from "@potato/lib";
import HeroSection from "@/components/HeroSection";
import AnimeGrid from "@/components/AnimeGrid";

export default async function HomePage() {
  const [heroList, trending] = await Promise.all([
    fetchTopAiring(1),
    fetchTopAiring(12),
  ]);

  const hero = heroList[0];

  return (
    <>
      {hero && <HeroSection anime={hero} />}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-lg font-semibold mb-6 text-foreground">
          Trending Now
        </h2>
        <AnimeGrid anime={trending} />
      </section>
    </>
  );
}
