import { BarChart3, Landmark, PenLine } from "lucide-react";
import type { ProjectVisual as ProjectVisualType } from "@/data/projects";
import { T } from "@/components/common/PreferencesProvider";
import { cn } from "@/lib/utils";

export function ProjectVisual({
  type,
  large = false,
}: {
  type: ProjectVisualType;
  large?: boolean;
}) {
  if (type === "banking") {
    return (
      <div
        className={cn(
          "project-visual theme-static-art relative grid h-full min-h-64 grid-cols-[0.8fr_1.2fr] overflow-hidden bg-[#e9edf2] p-5 text-[#101319]",
          large && "project-visual--large min-h-[28rem] p-8",
        )}
        aria-label="Abstract banking platform interface mockup"
        role="img"
      >
        <div className="border-r border-black/10 pr-4">
          <div className="flex items-center gap-2">
            <Landmark size={16} strokeWidth={1.6} />
            <span className="font-mono text-[0.55rem] uppercase tracking-widest">
              <T text="Open banking" />
            </span>
          </div>
          <div className="mt-10 space-y-3">
            {["Overview", "Transfers", "Payroll", "History"].map((item, index) => (
              <div
                key={item}
                className={cn(
                  "flex items-center justify-between border-b py-2 font-mono text-[0.5rem] uppercase tracking-wider",
                  index === 0 ? "border-blue-500 text-blue-600" : "border-black/10 text-black/45",
                )}
              >
                <span><T text={item} /></span>
                <span>0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="pl-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[0.5rem] uppercase tracking-wider text-black/45">
                <T text="Transaction flow" />
              </p>
              <p className="mt-1 text-lg font-semibold tracking-[-0.04em]">
                <T text="24/7 transfers" />
              </p>
            </div>
            <span className="size-2 bg-blue-500" />
          </div>
          <div className="mt-8 grid grid-cols-3 gap-2">
            {[72, 48, 86].map((height, index) => (
              <div key={height} className="flex h-24 items-end bg-white p-2">
                <span
                  className={cn("w-full", index === 2 ? "bg-blue-500" : "bg-black/15")}
                  style={{ height: `${height}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 border border-black/10 bg-white p-3">
            <BarChart3 size={15} />
            <span className="font-mono text-[0.5rem] uppercase tracking-wider">
              <T text="Validated · realtime" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "landing") {
    return (
      <div
        className={cn(
          "project-visual theme-static-art relative h-full min-h-64 overflow-hidden bg-[#dfe8f7] p-5 text-[#0d1c31]",
          large && "project-visual--large min-h-[28rem] p-8",
        )}
        aria-label="Responsive landing page mockup"
        role="img"
      >
        <div className="absolute -right-[8%] top-[12%] aspect-square w-[48%] rounded-full border-[1.6rem] border-blue-500/80" />
        <div className="relative h-full border border-[#0d1c31]/15 bg-[#f8fbff] p-5 shadow-2xl shadow-blue-900/10">
          <div className="flex items-center justify-between border-b border-black/10 pb-3">
            <span className="text-xs font-bold tracking-[-0.04em]">TASKEN</span>
            <div className="flex gap-2">
              <span className="h-1 w-7 bg-black/20" />
              <span className="h-1 w-7 bg-black/20" />
              <span className="h-1 w-7 bg-blue-500" />
            </div>
          </div>
          <div className="grid h-[80%] grid-cols-[1.15fr_0.85fr] items-center gap-4">
            <div>
              <p className="max-w-[10rem] text-[clamp(1.4rem,3vw,2.6rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
                <T text="Work, made clear." />
              </p>
              <div className="mt-4 h-2 w-20 bg-blue-500" />
              <div className="mt-3 h-1 w-28 bg-black/15" />
            </div>
            <div className="grid aspect-[4/3] place-items-center bg-blue-100">
              <div className="grid size-20 place-items-center rounded-full bg-blue-500 text-white">
                <span className="font-mono text-[0.6rem]">01 → 03</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "project-visual theme-static-art relative h-full min-h-64 overflow-hidden bg-[#ded9cf] p-5 text-[#1a1815]",
        large && "project-visual--large min-h-[28rem] p-8",
      )}
      aria-label="Blog management interface mockup"
      role="img"
    >
      <div className="grid h-full grid-cols-[0.85fr_1.15fr] gap-3">
        <div className="bg-[#181715] p-5 text-white">
          <PenLine size={20} strokeWidth={1.5} />
          <p className="mt-8 max-w-[8rem] text-2xl font-semibold leading-[0.95] tracking-[-0.05em]">
            <T text="Stories in progress." />
          </p>
          <div className="mt-7 h-px w-full bg-white/15" />
          <p className="mt-3 font-mono text-[0.5rem] uppercase tracking-wider text-white/50">
            <T text="Role based · API" />
          </p>
        </div>
        <div className="bg-[#f8f4eb] p-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.5rem] uppercase tracking-wider"><T text="Recent posts" /></p>
            <span className="grid size-6 place-items-center bg-[#181715] text-xs text-white">+</span>
          </div>
          <div className="mt-6 space-y-3">
            {[["Clean systems", "Published"], ["API field notes", "Draft"], ["Architecture log", "Review"]].map(
              ([title, status], index) => (
                <div key={title} className="border-b border-black/10 pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold"><T text={title} /></span>
                    <span className="font-mono text-[0.45rem] uppercase tracking-wider text-black/40"><T text={status} /></span>
                  </div>
                  <div className="mt-3 h-1 bg-black/10">
                    <span className="block h-full bg-black/40" style={{ width: `${82 - index * 18}%` }} />
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
