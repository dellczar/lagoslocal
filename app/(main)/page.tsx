import { cacheLife } from "next/cache";
import { AppHeader } from "@/components/AppHeader";
import { HoodPicker } from "@/components/HoodPicker";
import { Events } from "@/components/home/Events";
import { HeroReels } from "@/components/home/HeroReels";
import { NightSpots } from "@/components/home/NightSpots";
import { TopRestaurants } from "@/components/home/TopRestaurants";
import { WhatsNew } from "@/components/home/WhatsNew";
import { getHomeSections, getNeighbourhoods } from "@/lib/data";

// Home: video highlights, then What's new, Events, Top restaurants and Night spots.
export default async function HomePage() {
  "use cache";
  cacheLife("minutes");

  const [hoods, home] = await Promise.all([getNeighbourhoods(), getHomeSections()]);

  return (
    <>
      <AppHeader>
        <HoodPicker hoods={hoods} initial="lekki" />
      </AppHeader>
      <HeroReels reels={home.featured} />
      <WhatsNew posts={home.whatsNew} now={home.asOf} />
      <Events events={home.events} />
      <TopRestaurants restaurants={home.topRestaurants} now={home.asOf} />
      <NightSpots spots={home.nightSpots} now={home.asOf} />
    </>
  );
}
