import { BlurFade } from "@/components/ui/blur-fade"
import { Eyebrow } from "@/components/eyebrow"
import { cn } from "@/lib/utils"

import { timeline } from "@/data/impact"

export function Timeline() {
  return (
    <section id="timeline" className="relative mx-auto max-w-4xl px-6 py-24">
      <BlurFade inView delay={0.05}>
        <Eyebrow className="mb-4" dot="#2dd4bf">
          Growth over nine months
        </Eyebrow>
        <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          From login fixes to leading a token platform.
        </h2>
      </BlurFade>

      <div className="relative mt-12 pl-8">
        {/* vertical spine */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-violet/40 via-line to-teal/40" />

        <div className="space-y-8">
          {timeline.map((t, i) => (
            <BlurFade key={t.month} inView delay={0.05 + i * 0.04} direction="right" offset={12}>
              <div className="relative">
                <span
                  className={cn(
                    "absolute -left-[29px] top-1.5 size-3.5 rounded-full border-2 border-bg",
                    t.teal ? "bg-teal shadow-[0_0_12px] shadow-teal/50" : "bg-violet shadow-[0_0_12px] shadow-violet/40"
                  )}
                />
                <div className="flex flex-col gap-1 rounded-xl border border-line bg-panel/50 p-4 transition-colors hover:border-line/80 sm:flex-row sm:items-baseline sm:gap-4">
                  <div className="shrink-0 font-mono text-xs font-medium text-muted sm:w-20">{t.month}</div>
                  <div>
                    <div className="text-sm font-semibold text-fg">{t.title}</div>
                    <div className="mt-0.5 text-sm text-muted">{t.desc}</div>
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}
