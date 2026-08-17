import { BlurFade } from "@/components/ui/blur-fade"

export function Footer() {
  return (
    <footer className="relative border-t border-line px-6 py-14">
      <BlurFade inView delay={0.05}>
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-sm font-semibold text-fg">Harsh Mehta</div>
            <div className="text-xs text-muted">Software Development Engineer · AT Digital · AIM · CVS Health / Aetna</div>
          </div>
        </div>
      </BlurFade>
    </footer>
  )
}
