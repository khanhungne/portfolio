import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="dev-grid grid min-h-dvh place-items-center bg-dev-bg px-5 text-center text-white"
    >
      <div>
        <p className="eyebrow text-dev-accent">Error / 404</p>
        <h1 className="mt-6 text-[clamp(4rem,14vw,10rem)] font-semibold leading-none tracking-[-0.08em]">
          Frame missing.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-white/55">
          The page you are looking for is outside this system.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex min-h-12 items-center gap-3 border border-white/25 px-5 text-xs font-semibold uppercase tracking-[0.14em] hover:border-dev-accent hover:text-dev-accent"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Return home
        </Link>
      </div>
    </main>
  );
}
