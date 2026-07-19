import Link from "next/link";
import { personalInfo } from "@/data/personal";
import { SocialLinks } from "@/components/common/SocialLinks";
import { T } from "@/components/common/PreferencesProvider";
import { cn } from "@/lib/utils";

export function Footer({ theme }: { theme: "developer" | "model" }) {
  const developer = theme === "developer";

  return (
    <footer
      className={cn(
        "border-t py-8",
        developer
          ? "border-white/10 bg-dev-bg text-white"
          : "border-black/10 bg-model-bg text-black",
      )}
    >
      <div className="site-container grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Link href="/" className="text-sm font-semibold uppercase tracking-[0.18em]">
            {personalInfo.shortName}
          </Link>
          <p className="mt-3 text-xs uppercase tracking-[0.14em] opacity-50">
            <T text="Backend Developer & Model" /> · <T text={personalInfo.location} />
          </p>
          <p className="mt-1 text-xs opacity-45">© {new Date().getFullYear()} Nguyễn Khánh Hưng</p>
        </div>
        <SocialLinks showLabels={false} className="md:justify-end" />
      </div>
    </footer>
  );
}
