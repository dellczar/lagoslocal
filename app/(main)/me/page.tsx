import type { Metadata } from "next";
import { AppHeader } from "@/components/AppHeader";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Profile" };

export default function Page() {
  return (
    <>
      <AppHeader />
      <ComingSoon title="Profile" phase={6}>
        Your saved posts, lists, passport stamps and reviews.
      </ComingSoon>
    </>
  );
}
