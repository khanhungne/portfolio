import type { Metadata } from "next";
import { CinematicHero } from "@/components/home/CinematicHero";

export const metadata: Metadata = {
  title: "Hung Nguyen — Two worlds. One identity.",
  description:
    "Developer and model portfolio of Hung Nguyen, based in Vietnam.",
  alternates: { canonical: "/home-v2" },
};

export default function HomeV2Page() {
  return <CinematicHero />;
}
