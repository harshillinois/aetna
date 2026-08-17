import { motion } from "motion/react"

import { Marquee } from "@/components/ui/marquee"
import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Eyebrow } from "@/components/eyebrow"

import { repos, stack } from "@/data/impact"

const maxCommits = Math.max(...repos.map((r) => r.commits))
const totalCommits = repos.reduce((s, r) => s + r.commits, 0)

export function Breadth() {
  return (
    <section id="breadth" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-6">
        <BlurFade inView delay={0.05}>
          <Eyebrow className="mb-4" dot="#8b7cf6">
            Technical breadth
          </Eyebrow>
          <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Seven repositories. <NumberTicker value={totalCommits} className="text-gold" /> commits.
          </h2>
        </BlurFade>

        {/* Commit bars */}
        <div className="mt-12 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <BlurFade inView delay={0.12}>
            <div className="space-y-3.5">
              {repos.map((r, i) => (
                <div key={r.name} className="flex items-center gap-3">
                  <div className="w-40 shrink-0 truncate font-mono text-xs text-muted">{r.name}</div>
                  <div className="relative h-6 flex-1 overflow-hidden rounded-md bg-panel">
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-md bg-gradient-to-r from-gold/70 to-teal/70"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(r.commits / maxCommits) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease: "easeOut" }}
                    />
                  </div>
                  <div className="w-8 shrink-0 text-right font-mono text-xs text-fg/80">{r.commits}</div>
                </div>
              ))}
            </div>
          </BlurFade>

          <BlurFade inView delay={0.2}>
            <div className="flex h-full flex-col justify-center rounded-2xl border border-line bg-panel/40 p-6">
              <p className="text-sm leading-relaxed text-muted">
                Contributions span front-end micro-frontends, Node.js services, a Java/Spring token
                platform, and the CI/CD that ships them, from{" "}
                <span className="text-fg">member login UIs</span> to{" "}
                <span className="text-gold">OAuth2 token infrastructure</span> on AWS.
              </p>
            </div>
          </BlurFade>
        </div>
      </div>

      {/* Tech stack marquee */}
      <BlurFade inView delay={0.25}>
        <div className="relative mt-14">
          <Marquee pauseOnHover className="[--duration:32s]">
            {stack.map((tech) => (
              <div
                key={tech}
                className="mx-1 flex items-center rounded-full border border-line bg-panel/60 px-5 py-2 text-sm font-medium text-fg/85"
              >
                {tech}
              </div>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
        </div>
      </BlurFade>
    </section>
  )
}
