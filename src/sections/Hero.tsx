import { ArrowDown } from "lucide-react"

import { AuroraText } from "@/components/ui/aurora-text"
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Particles } from "@/components/ui/particles"
import { Meteors } from "@/components/ui/meteors"
import { DotPattern } from "@/components/ui/dot-pattern"
import { ShinyButton } from "@/components/ui/shiny-button"
import { BlurFade } from "@/components/ui/blur-fade"
import { cn } from "@/lib/utils"

import { hero } from "@/data/impact"

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-20">
      {/* Background layers */}
      <DotPattern
        width={32}
        height={32}
        className={cn(
          "text-line/60 [mask-image:radial-gradient(60vw_circle_at_center,white,transparent)]"
        )}
      />
      <Particles className="absolute inset-0" quantity={55} color="#f0b429" ease={70} staticity={40} />
      <Meteors number={10} />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <BlurFade delay={0.05}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-4 py-1.5 backdrop-blur">
            <AnimatedShinyText className="text-xs font-medium tracking-wide">
              Harsh Mehta · SDE · AT Digital · AIM
            </AnimatedShinyText>
          </div>
        </BlurFade>

        <BlurFade delay={0.15}>
          <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl md:text-6xl">
            Nine months. One identity platform made{" "}
            <AuroraText
              className="font-bold"
              colors={["#f0b429", "#f7cf6b", "#2dd4bf", "#8b7cf6"]}
              speed={1.2}
            >
              faster, safer, and cloud-native.
            </AuroraText>
          </h1>
        </BlurFade>

        <BlurFade delay={0.28}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {hero.lede}
          </p>
        </BlurFade>

        <BlurFade delay={0.4}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <ShinyButton
              onClick={() =>
                document.getElementById("programs")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore the work
            </ShinyButton>
            <a
              href="#ledger"
              className="rounded-lg border border-line px-6 py-2 text-sm font-medium text-muted transition-colors hover:border-gold/50 hover:text-fg"
            >
              See the full ledger
            </a>
          </div>
        </BlurFade>

        {/* Stat strip */}
        <BlurFade delay={0.55}>
          <div className="mt-16 grid w-full grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line/70 sm:grid-cols-4">
            {hero.stats.map((s) => (
              <div key={s.label} className="bg-panel/80 px-5 py-6 backdrop-blur">
                <div className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                  <NumberTicker value={s.value} className="text-fg" />
                </div>
                <div className="mt-1.5 text-sm font-medium text-fg/90">{s.label}</div>
                <div className="mt-0.5 text-xs text-muted">{s.sub}</div>
              </div>
            ))}
          </div>
        </BlurFade>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted/60">
        <ArrowDown className="size-5 animate-bounce" />
      </div>
    </section>
  )
}
