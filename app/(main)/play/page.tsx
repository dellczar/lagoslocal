import type { Metadata } from "next";
import { AppHeader } from "@/components/AppHeader";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Play" };

export default function Page() {
  return (
    <>
      <AppHeader />
      <ComingSoon title="Play" phase={5}>
        Battle of the week, giveaways, Lagos Passport and the daily quiz.
      </ComingSoon>
    </>
  );
}
