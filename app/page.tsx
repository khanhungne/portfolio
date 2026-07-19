import type { Metadata } from "next";
import { SplitHero } from "@/components/home/SplitHero";
import { siteConfig } from "@/data/personal";

export const metadata: Metadata = {
  title: "Nguyễn Khánh Hưng — Developer & Model",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <SplitHero />;
}
