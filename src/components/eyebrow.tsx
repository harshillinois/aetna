import type { ReactNode } from "react"

import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { cn } from "@/lib/utils"

// Shared section eyebrow: a shimmering label in a bordered pill, with a small
// accent dot. Replaces the old hand-rolled "hairline + uppercase text" markup
// so every section header reads the same across the app (Magic UI shimmer).
export function Eyebrow({
  children,
  dot = "#f0b429",
  className,
}: {
  children: ReactNode
  /** Accent dot color (hex). Defaults to brand gold. */
  dot?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border border-line bg-panel/50 px-3 py-1 backdrop-blur transition-colors duration-300 hover:border-line/80",
        className,
      )}
    >
      <span
        aria-hidden
        className="size-1.5 rounded-full"
        style={{ background: dot, boxShadow: `0 0 8px ${dot}` }}
      />
      <AnimatedShinyText
        shimmerWidth={80}
        className="mx-0 max-w-none text-[11px] font-semibold uppercase tracking-[0.2em]"
      >
        {children}
      </AnimatedShinyText>
    </div>
  )
}
