import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { PreferenceControls } from "@/components/common/PreferenceControls";
import { T } from "@/components/common/PreferencesProvider";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="dev-grid relative grid min-h-dvh place-items-center bg-dev-bg px-5 text-center text-white"
    >
      <PreferenceControls className="absolute right-5 top-5" />
      <div>
        <p className="eyebrow text-dev-accent"><T text="Error / 404" /></p>
        <h1 className="mt-6 text-[clamp(4rem,14vw,10rem)] font-semibold leading-none tracking-[-0.08em]">
          <T text="Frame missing." />
        </h1>
        <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-white/55">
          <T text="The page you are looking for is outside this system." />
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex min-h-12 items-center gap-3 border border-white/25 px-5 text-xs font-semibold uppercase tracking-[0.14em] hover:border-dev-accent hover:text-dev-accent"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          <T text="Return home" />
        </Link>
      </div>
    </main>
  );
}
