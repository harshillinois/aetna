import { useState } from "react"

import { ScrollProgress } from "@/components/ui/scroll-progress"
import { cn } from "@/lib/utils"
import { Hero } from "@/sections/Hero"
import { Programs } from "@/sections/Programs"
import { Timeline } from "@/sections/Timeline"
import { Ledger } from "@/sections/Ledger"
import { Breadth } from "@/sections/Breadth"
import { WeeklyLog } from "@/sections/WeeklyLog"
import { Footer } from "@/sections/Footer"

type View = "overview" | "weekly"

const tabs: { key: View; label: string }[] = [
  { key: "overview", label: "Impact Overview" },
  { key: "weekly", label: "Weekly Log" },
]

function App() {
  const [view, setView] = useState<View>("overview")

  const go = (v: View) => {
    setView(v)
    window.scrollTo({ top: 0, behavior: "auto" })
  }

  return (
    <main className="relative min-h-screen bg-bg text-fg">
      <ScrollProgress className="from-gold via-teal to-violet" />

      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-6 py-3">
          <nav className="flex items-center gap-1 rounded-full border border-line bg-panel/60 p-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => go(t.key)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  view === t.key
                    ? "bg-gold/15 text-gold"
                    : "text-muted hover:text-fg"
                )}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {view === "overview" ? (
        <>
          <Hero />
          <Programs />
          <Timeline />
          <Breadth />
          <Ledger />
        </>
      ) : (
        <WeeklyLog />
      )}

      <Footer />
    </main>
  )
}

export default App
