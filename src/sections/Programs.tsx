import { Crown } from "lucide-react"

import { MagicCard } from "@/components/ui/magic-card"
import { BorderBeam } from "@/components/ui/border-beam"
import { NumberTicker } from "@/components/ui/number-ticker"
import { BlurFade } from "@/components/ui/blur-fade"
import { Eyebrow } from "@/components/eyebrow"
import { cn } from "@/lib/utils"

import { programs, items, hero, type Program } from "@/data/impact"

const accentText: Record<Program["accent"], string> = {
  gold: "text-gold",
  teal: "text-teal",
  violet: "text-violet",
}
const accentDot: Record<Program["accent"], string> = {
  gold: "bg-gold",
  teal: "bg-teal",
  violet: "bg-violet",
}

function programStats(key: Program["key"]) {
  const list = items.filter((i) => i.program === key)
  const points = list.reduce((sum, i) => sum + i.points, 0)
  return { count: list.length, points }
}

export function Programs() {
  return (
    <section id="programs" className="relative mx-auto max-w-6xl px-6 py-24">
      <BlurFade inView delay={0.05}>
        <Eyebrow className="mb-4">Impact by program</Eyebrow>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          Five programs. One that I led end to end.
        </h2>
      </BlurFade>

      {/* Flagship: Token Minting */}
      {(() => {
        const flagship = programs[0]
        return (
          <BlurFade inView delay={0.15}>
            <div className="relative mt-10 overflow-hidden rounded-2xl">
              <MagicCard
                className="p-0"
                gradientFrom="#f0b429"
                gradientTo="#2dd4bf"
                gradientColor="#1a1305"
                gradientOpacity={0.55}
              >
                <div className="relative grid gap-8 p-8 md:grid-cols-[1.3fr_1fr] md:p-10">
                  <div>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                      <Crown className="size-3.5" /> Flagship · led end to end
                    </div>
                    <h3 className="text-2xl font-semibold text-fg sm:text-3xl">{flagship.name}</h3>
                    <p className="mt-1 text-sm font-medium text-gold/90">{flagship.tagline}</p>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{flagship.blurb}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-px self-center overflow-hidden rounded-xl border border-line bg-line/70">
                    {hero.flagship.map((f) => (
                      <div key={f.label} className="bg-panel/80 px-4 py-5">
                        <div className="text-2xl font-semibold text-fg sm:text-3xl">
                          {f.raw ? f.value : <NumberTicker value={f.value} className="text-fg" />}
                        </div>
                        <div className="mt-1 text-xs leading-tight text-muted">{f.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <BorderBeam size={140} duration={9} colorFrom="#f0b429" colorTo="#2dd4bf" />
                <BorderBeam size={140} duration={9} delay={4.5} colorFrom="#8b7cf6" colorTo="#f0b429" />
              </MagicCard>
            </div>
          </BlurFade>
        )
      })()}

      {/* Remaining programs */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {programs.slice(1).map((p, i) => {
          const s = programStats(p.key)
          return (
            <BlurFade key={p.key} inView delay={0.2 + i * 0.08}>
              <div className="h-full rounded-2xl">
                <MagicCard className="h-full rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={cn("size-2 rounded-full", accentDot[p.accent])} />
                        <h3 className="text-lg font-semibold text-fg">{p.name}</h3>
                      </div>
                      <p className={cn("mt-0.5 text-xs font-medium", accentText[p.accent])}>{p.tagline}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-semibold text-fg">
                        <NumberTicker value={s.count} className="text-fg" />
                      </div>
                      <div className="text-[11px] text-muted">items</div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{p.blurb}</p>
                  {s.points > 0 && (
                    <div className="mt-4 inline-flex rounded-md border border-line bg-ink/50 px-2.5 py-1 text-xs text-muted">
                      {s.points} story points
                    </div>
                  )}
                </MagicCard>
              </div>
            </BlurFade>
          )
        })}
      </div>
    </section>
  )
}
