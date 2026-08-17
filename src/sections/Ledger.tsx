import { useMemo, useState } from "react"
import { Search, ExternalLink } from "lucide-react"

import { BlurFade } from "@/components/ui/blur-fade"
import { Eyebrow } from "@/components/eyebrow"
import { cn } from "@/lib/utils"

import {
  items,
  programs,
  statusLabel,
  JIRA_BASE,
  type ProgramKey,
  type Status,
} from "@/data/impact"

const statusStyle: Record<Status, string> = {
  done: "bg-teal/10 text-teal border-teal/25",
  prog: "bg-gold/10 text-gold border-gold/25",
  todo: "bg-muted/10 text-muted border-line",
}

const programName = new Map(programs.map((p) => [p.key, p.name]))

type Filter = "all" | ProgramKey

export function Ledger() {
  const [filter, setFilter] = useState<Filter>("all")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((i) => {
      const matchesProgram = filter === "all" || i.program === filter
      const matchesQuery =
        !q ||
        i.id.toLowerCase().includes(q) ||
        i.title.toLowerCase().includes(q)
      return matchesProgram && matchesQuery
    })
  }, [filter, query])

  const totalPoints = filtered.reduce((s, i) => s + i.points, 0)

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    ...programs.map((p) => ({ key: p.key as Filter, label: p.name })),
  ]

  return (
    <section id="ledger" className="relative mx-auto max-w-6xl px-6 py-24">
      <BlurFade inView delay={0.05}>
        <Eyebrow className="mb-4">The receipts</Eyebrow>
        <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          Every work item, filterable.
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          43 items pulled from Rally and Jira. Filter by program or search by ID and title,
          nothing here is invented.
        </p>
      </BlurFade>

      {/* Controls */}
      <BlurFade inView delay={0.15}>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setFilter(t.key)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  filter === t.key
                    ? "border-gold/50 bg-gold/10 text-gold"
                    : "border-line bg-panel/50 text-muted hover:border-line/80 hover:text-fg"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID or title…"
              className="w-full rounded-lg border border-line bg-panel/50 py-2 pl-9 pr-3 text-sm text-fg placeholder:text-muted/70 outline-none transition-colors focus:border-gold/50"
            />
          </div>
        </div>
      </BlurFade>

      {/* Result count */}
      <div className="mt-4 flex items-center gap-3 text-xs text-muted">
        <span>
          {filtered.length} item{filtered.length !== 1 ? "s" : ""}
        </span>
        <span className="h-1 w-1 rounded-full bg-line" />
        <span>{totalPoints} story points</span>
      </div>

      {/* Table */}
      <BlurFade inView delay={0.2}>
        <div className="mt-4 overflow-hidden rounded-2xl border border-line">
          <div className="max-h-[560px] overflow-y-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="sticky top-0 z-10 bg-panel-2 shadow-[0_1px_0_0_var(--color-line)]">
                <tr className="text-xs uppercase tracking-wider text-muted">
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Title</th>
                  <th className="hidden px-4 py-3 font-medium sm:table-cell">Program</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 text-right font-medium">Pts</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((i) => {
                  const isJira = i.source === "Jira"
                  return (
                    <tr
                      key={i.id}
                      className="border-t border-line/60 transition-colors hover:bg-panel/60"
                    >
                      <td className="px-4 py-3 font-mono text-xs">
                        {isJira ? (
                          <a
                            href={`${JIRA_BASE}${i.id}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-teal hover:underline"
                          >
                            {i.id} <ExternalLink className="size-3" />
                          </a>
                        ) : (
                          <span className="text-fg/80">{i.id}</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-fg/90">{i.title}</td>
                      <td className="hidden px-4 py-3 text-muted sm:table-cell">
                        {programName.get(i.program)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "text-xs",
                            i.type === "Defect" ? "text-violet" : "text-muted"
                          )}
                        >
                          {i.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs text-muted">
                        {i.points || "·"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium",
                            statusStyle[i.status]
                          )}
                        >
                          {statusLabel[i.status]}
                        </span>
                      </td>
                    </tr>
                  )
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-muted">
                      No items match “{query}”.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </BlurFade>
    </section>
  )
}
