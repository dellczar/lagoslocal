import { cacheLife } from "next/cache";
import { AppHeader } from "@/components/AppHeader";
import { HoodSwitcher } from "@/components/HoodSwitcher";
import { PostCard } from "@/components/PostCard";
import { StoriesRow } from "@/components/StoriesRow";
import { getBusinesses, getLatestPosts, getNeighbourhoods } from "@/lib/data";

// Phase 0 home: app shell with header, neighbourhood switcher, stories and the latest posts.
// The full feed (tabs, reels strip, deals, reviews, paging) is Phase 2.
export default async function HomePage() {
  "use cache";
  cacheLife("minutes");

  const [hoods, businesses, { posts, asOf }] = await Promise.all([
    getNeighbourhoods(),
    getBusinesses(),
    getLatestPosts(10),
  ]);

  return (
    <>
      <AppHeader>
        <HoodSwitcher hoods={hoods} initial="lekki" />
      </AppHeader>
      <StoriesRow businesses={businesses.slice(0, 8)} />
      <div className="flex flex-col gap-2.5 py-2.5">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} now={asOf} />
        ))}
      </div>
    </>
  );
}
