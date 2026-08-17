import { useEffect, useState, type ReactNode } from "react"
import {
  Crown,
  GitCommitHorizontal,
  GitPullRequest,
  ExternalLink,
  ChevronRight,
  Check,
  X,
  CalendarDays,
  Ticket,
  CalendarRange,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { MagicCard } from "@/components/ui/magic-card"
import { BorderBeam } from "@/components/ui/border-beam"
import { Eyebrow } from "@/components/eyebrow"
import { NumberTicker } from "@/components/ui/number-ticker"
import { BlurFade } from "@/components/ui/blur-fade"
import { DotPattern } from "@/components/ui/dot-pattern"
import { cn } from "@/lib/utils"

import {
  programs,
  items,
  statusLabel,
  JIRA_BASE,
  type ProgramKey,
  type WorkItem,
} from "@/data/impact"
import { weeks, weeklyStats, type WeekEntry } from "@/data/weekly"
import {
  commitsForWeek,
  commitCountForWeek,
  weekDiffStats,
  type Commit,
} from "@/data/commits"
import { deepDives, type DeepDive } from "@/data/deepdive"

type Accent = "gold" | "teal" | "violet"

const prog = new Map(programs.map((p) => [p.key, p]))

const accent = {
  gold: {
    text: "text-gold",
    dot: "bg-gold",
    ring: "ring-gold/30",
    chip: "border-gold/25 bg-gold/10 text-gold",
    node: "border-gold/60 bg-gold/15",
    from: "#f0b429",
    to: "#f7cf6b",
  },
  teal: {
    text: "text-teal",
    dot: "bg-teal",
    ring: "ring-teal/30",
    chip: "border-teal/25 bg-teal/10 text-teal",
    node: "border-teal/60 bg-teal/15",
    from: "#2dd4bf",
    to: "#5eead4",
  },
  violet: {
    text: "text-violet",
    dot: "bg-violet",
    ring: "ring-violet/30",
    chip: "border-violet/25 bg-violet/10 text-violet",
    node: "border-violet/60 bg-violet/15",
    from: "#8b7cf6",
    to: "#a78bfa",
  },
} satisfies Record<Accent, unknown> as Record<
  Accent,
  {
    text: string
    dot: string
    ring: string
    chip: string
    node: string
    from: string
    to: string
  }
>

function accentFor(key: ProgramKey): Accent {
  return (prog.get(key)?.accent ?? "gold") as Accent
}

function ticketHref(id: string): string | null {
  return id.startsWith("TLAHPPSS") ? `${JIRA_BASE}${id}` : null
}

const itemById = new Map<string, WorkItem>(items.map((i) => [i.id, i]))

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]

// "2026-07-22" -> "Jul 22" (string slice, no timezone surprises).
function fmtDate(iso: string): string {
  const [, m, d] = iso.split("-")
  return `${MONTHS[Number(m) - 1]} ${Number(d)}`
}

const statusStyle: Record<WorkItem["status"], string> = {
  done: "bg-teal",
  prog: "bg-gold",
  todo: "bg-muted",
}

// Drop the trailing " (#NN)" from a commit subject: the PR shows as its own badge.
function prettySubject(s: string): string {
  return s.replace(/\s*\(#\d+\)\s*$/, "").trim()
}

// Group a week's commits by repo, preserving newest-first order.
function groupByRepo(list: Commit[]) {
  const groups: { repo: string; items: Commit[] }[] = []
  for (const c of list) {
    const last = groups[groups.length - 1]
    if (last && last.repo === c.repo) last.items.push(c)
    else {
      const existing = groups.find((g) => g.repo === c.repo)
      if (existing) existing.items.push(c)
      else groups.push({ repo: c.repo, items: [c] })
    }
  }
  return groups
}

// Group weeks by month, preserving the newest-first order of `weeks`.
function groupByMonth(list: WeekEntry[]) {
  const groups: { month: string; entries: WeekEntry[] }[] = []
  for (const w of list) {
    const last = groups[groups.length - 1]
    if (last && last.month === w.month) last.entries.push(w)
    else groups.push({ month: w.month, entries: [w] })
  }
  return groups
}

function TicketChips({ tickets }: { tickets: string[] }) {
  if (tickets.length === 0) return null
  return (
    <div className="flex flex-wrap gap-1.5">
      {tickets.map((id) => {
        const href = ticketHref(id)
        return href ? (
          <a
            key={id}
            href={href}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 rounded-md border border-line bg-ink/40 px-2 py-0.5 font-mono text-[11px] text-teal transition-colors hover:border-teal/40"
          >
            {id}
            <ExternalLink className="size-2.5" />
          </a>
        ) : (
          <span
            key={id}
            className="inline-flex items-center rounded-md border border-line bg-ink/40 px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {id}
          </span>
        )
      })}
    </div>
  )
}

function Metric({
  value,
  node,
  label,
}: {
  value?: string
  node?: ReactNode
  label: string
}) {
  return (
    <div className="bg-panel/80 px-3 py-3 text-center">
      <div className="text-lg font-semibold text-fg sm:text-xl">
        {node ?? value}
      </div>
      <div className="mt-0.5 text-[10px] uppercase tracking-wide text-muted/70">
        {label}
      </div>
    </div>
  )
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted/70">
      {children}
    </div>
  )
}

// A compact, linkable ticket pill (Jira tickets link out; Rally IDs are plain).
function TicketMini({ id }: { id: string }) {
  const href = ticketHref(id)
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="inline-flex items-center gap-0.5 rounded border border-line bg-ink/40 px-1.5 py-0.5 font-mono text-[10px] text-teal transition-colors hover:border-teal/40"
    >
      {id}
      <ExternalLink className="size-2.5" />
    </a>
  ) : (
    <span className="inline-flex items-center rounded border border-line bg-ink/40 px-1.5 py-0.5 font-mono text-[10px] text-muted">
      {id}
    </span>
  )
}

// The substantive, code-derived narrative for a week: what each change actually
// did, dug out of the real commit diffs. Every claim traces to a commit.
function DeepDiveSection({
  dive,
  a,
}: {
  dive: DeepDive
  a: (typeof accent)[Accent]
}) {
  return (
    <div className="mt-7">
      <SectionLabel>
        <span>Deep dive</span>
        <span className="font-mono text-[11px] font-normal normal-case tracking-normal text-muted/70">
          {dive.changes.length} change{dive.changes.length !== 1 ? "s" : ""}
        </span>
      </SectionLabel>

      <p
        className="mt-3 border-l-2 pl-3.5 text-[13px] leading-relaxed text-fg/80"
        style={{ borderColor: a.from }}
      >
        {dive.narrative}
      </p>

      {dive.changes.length > 0 && (
        <div className="mt-4 space-y-2.5">
          {dive.changes.map((c, i) => (
            <div key={i} className="rounded-lg border border-line/60 bg-ink/30 p-3.5">
              <div className="flex items-start gap-2.5">
                <span className={cn("mt-1 h-3.5 w-1 shrink-0 rounded-full", a.dot)} />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold leading-snug text-fg">
                    {c.title}
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                    {c.detail}
                  </p>

                  {(c.repo || c.ticket || c.pr) && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {c.repo && (
                        <span className="font-mono text-[10px] text-muted/70">
                          {c.repo}
                        </span>
                      )}
                      {c.ticket &&
                        c.ticket
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean)
                          .map((t) => <TicketMini key={t} id={t} />)}
                      {c.pr && (
                        <span className="inline-flex items-center gap-0.5 rounded border border-line bg-panel-2 px-1.5 py-0.5 font-mono text-[10px] text-muted">
                          <GitPullRequest className="size-2.5" />
                          {c.pr}
                        </span>
                      )}
                    </div>
                  )}

                  {c.files && c.files.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {c.files.map((f) => (
                        <span
                          key={f}
                          className="rounded bg-panel-2/60 px-1.5 py-0.5 font-mono text-[10px] text-muted/60"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// The "why it matters" for a week: the outcomes each change delivered. Leads the
// modal so the takeaway lands before the technical detail.
function ImpactSection({
  impact,
  a,
}: {
  impact: string[]
  a: (typeof accent)[Accent]
}) {
  return (
    <div className="mt-6">
      <SectionLabel>
        <span>Impact</span>
      </SectionLabel>
      <div
        className="mt-3 rounded-xl border border-line/60 bg-panel-2/40 p-4"
        style={{ borderLeft: `2px solid ${a.from}` }}
      >
        <ul className="space-y-2">
          {impact.map((im, i) => (
            <li
              key={i}
              className="flex gap-2.5 text-[13px] leading-relaxed text-fg/85"
            >
              <Check className={cn("mt-0.5 size-4 shrink-0", a.text)} />
              <span>{im}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function WeekCard({ w, onOpen }: { w: WeekEntry; onOpen: () => void }) {
  const a = accent[accentFor(w.program)]
  const programName = prog.get(w.program)?.name ?? w.program
  const count = commitCountForWeek(w.ending)

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`View the detailed breakdown for the week of ${w.label}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onOpen()
        }
      }}
      className="group cursor-pointer rounded-2xl outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-gold/50"
    >
      <MagicCard
        className="rounded-2xl"
        gradientFrom={a.from}
        gradientTo={a.to}
        gradientColor="#12161f"
        gradientOpacity={0.5}
      >
        <div className={cn("p-6", w.quiet && "py-5")}>
          {/* header row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                  a.chip
                )}
              >
                <span className={cn("size-1.5 rounded-full", a.dot)} />
                {programName}
              </span>
              {w.flagship && (
                <span className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-[11px] font-semibold text-gold">
                  <Crown className="size-3" /> Flagship week
                </span>
              )}
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <GitCommitHorizontal className="size-3.5" />
              {count} commit{count !== 1 ? "s" : ""}
            </div>
          </div>

          {/* headline + summary */}
          <h3 className="mt-3 text-lg font-semibold leading-snug text-fg">
            {w.headline}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{w.summary}</p>

          {/* highlights */}
          {!w.quiet && w.highlights.length > 0 && (
            <ul className="mt-4 space-y-2">
              {w.highlights.map((h, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-fg/85">
                  <span
                    className={cn("mt-2 size-1.5 shrink-0 rounded-full", a.dot)}
                  />
                  <span className="leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          )}

          {/* footer: tickets + repos + open affordance */}
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line/60 pt-4">
            <TicketChips tickets={w.tickets} />
            {w.repos.length > 0 && (
              <div className="flex flex-wrap gap-1.5 text-[11px] text-muted/80">
                {w.repos.map((r) => (
                  <span key={r} className="font-mono">
                    {r}
                  </span>
                ))}
              </div>
            )}
            <span className="ml-auto inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-medium text-muted/60 transition-colors group-hover:text-fg">
              View breakdown
              <ChevronRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>

        {w.flagship && (
          <>
            <BorderBeam size={120} duration={9} colorFrom={a.from} colorTo={a.to} />
            <BorderBeam
              size={120}
              duration={9}
              delay={4.5}
              colorFrom="#8b7cf6"
              colorTo={a.from}
            />
          </>
        )}
      </MagicCard>
    </div>
  )
}

function WeekDetailModal({ w, onClose }: { w: WeekEntry; onClose: () => void }) {
  const a = accent[accentFor(w.program)]
  const programName = prog.get(w.program)?.name ?? w.program
  const year = w.ending.slice(0, 4)
  const commits = commitsForWeek(w.ending)
  const byRepo = groupByRepo(commits)
  const stats = weekDiffStats(w.ending)
  const dive = deepDives[w.ending]
  const points = w.tickets.reduce(
    (n, id) => n + (itemById.get(id)?.points ?? 0),
    0
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-bg/70 p-4 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Week of ${w.label}, ${year}`}
    >
      <motion.div
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-h-[85vh] overflow-y-auto">
          {/* sticky header */}
          <div className="sticky top-0 z-10 border-b border-line/60 bg-panel/95 px-6 py-4 backdrop-blur">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                    a.chip
                  )}
                >
                  <span className={cn("size-1.5 rounded-full", a.dot)} />
                  {programName}
                </span>
                {w.flagship && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-[11px] font-semibold text-gold">
                    <Crown className="size-3" /> Flagship week
                  </span>
                )}
                <span className="font-mono text-xs text-muted">
                  {w.label} · {year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="-mr-1.5 -mt-1.5 rounded-lg p-1.5 text-muted outline-none transition-colors hover:bg-line/50 hover:text-fg focus-visible:ring-2 focus-visible:ring-gold/50"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div className="px-6 py-5">
            <h3 className="text-xl font-semibold leading-snug text-fg">
              {w.headline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{w.summary}</p>

            {/* at-a-glance metrics, all git/ledger-derived */}
            <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line/60 sm:grid-cols-4">
              <Metric value={String(stats.commits)} label="Commits" />
              <Metric value={String(stats.prs)} label="PRs merged" />
              <Metric value={String(stats.files)} label="Files touched" />
              <Metric
                label="Lines"
                node={
                  <span className="font-mono text-base sm:text-lg">
                    <span className="text-teal">+{stats.add.toLocaleString()}</span>{" "}
                    <span className="text-rose-400/70">
                      -{stats.del.toLocaleString()}
                    </span>
                  </span>
                }
              />
            </div>
            {points > 0 && (
              <div className="mt-2 text-[11px] text-muted/70">
                {points} story point{points !== 1 ? "s" : ""} across{" "}
                {w.tickets.length} ticket{w.tickets.length !== 1 ? "s" : ""} this
                week.
              </div>
            )}

            {/* lead with the outcome: why the week mattered */}
            {dive?.impact && dive.impact.length > 0 && (
              <ImpactSection impact={dive.impact} a={a} />
            )}

            {/* then the verbose, code-derived history of what each change did */}
            {dive && <DeepDiveSection dive={dive} a={a} />}

            {/* everything that shipped (fallback when no deep dive exists) */}
            {!dive && w.highlights.length > 0 && (
              <div className="mt-6">
                <SectionLabel>
                  <span>What shipped</span>
                </SectionLabel>
                <ul className="mt-3 space-y-2.5">
                  {w.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-fg/85">
                      <span
                        className={cn(
                          "mt-2 size-1.5 shrink-0 rounded-full",
                          a.dot
                        )}
                      />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* real commits, grouped by repo */}
            {commits.length > 0 && (
              <div className="mt-7">
                <SectionLabel>
                  <span className="inline-flex items-center gap-1.5">
                    <GitCommitHorizontal className="size-3.5" />
                    Commits this week
                  </span>
                  <span className="font-mono text-[11px] font-normal normal-case tracking-normal text-muted/70">
                    {commits.length} logical
                  </span>
                </SectionLabel>
                <div className="mt-3 space-y-4">
                  {byRepo.map((g) => (
                    <div key={g.repo}>
                      <div className="mb-1.5 font-mono text-[11px] text-muted/80">
                        {g.repo}
                      </div>
                      <ul className="space-y-1.5">
                        {g.items.map((c) => (
                          <li
                            key={c.hash}
                            className="flex items-start gap-2.5 rounded-lg border border-line/60 bg-ink/30 px-3 py-2"
                          >
                            <code
                              className={cn(
                                "mt-0.5 shrink-0 font-mono text-[11px]",
                                a.text
                              )}
                            >
                              {c.hash}
                            </code>
                            <div className="min-w-0 flex-1">
                              <div className="text-[13px] leading-snug text-fg/85">
                                {prettySubject(c.subject)}
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[10px] text-muted/70">
                                <span>{fmtDate(c.date)}</span>
                                <span className="text-line">·</span>
                                <span>
                                  {c.files} file{c.files !== 1 ? "s" : ""}
                                </span>
                                <span className="text-teal/80">
                                  +{c.add.toLocaleString()}
                                </span>
                                <span className="text-rose-400/60">
                                  -{c.del.toLocaleString()}
                                </span>
                              </div>
                            </div>
                            {c.pr && (
                              <span className="mt-0.5 inline-flex shrink-0 items-center gap-0.5 rounded border border-line bg-panel-2 px-1.5 py-0.5 font-mono text-[10px] text-muted">
                                <GitPullRequest className="size-2.5" />
                                {c.pr}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* tickets, enriched from the work-item ledger where known */}
            {w.tickets.length > 0 &&
              (() => {
                const known = w.tickets
                  .map((id) => itemById.get(id))
                  .filter((it): it is WorkItem => Boolean(it))
                const unknown = w.tickets.filter((id) => !itemById.has(id))
                return (
                  <div className="mt-7">
                    <SectionLabel>
                      <span>Tickets</span>
                      {points > 0 && (
                        <span className="font-mono text-[11px] font-normal normal-case tracking-normal text-muted/70">
                          {points} pts
                        </span>
                      )}
                    </SectionLabel>

                    {known.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {known.map((it) => {
                          const href = ticketHref(it.id)
                          return (
                            <li
                              key={it.id}
                              className="flex items-center gap-3 rounded-lg border border-line/60 bg-ink/30 px-3 py-2"
                            >
                              <span
                                className={cn(
                                  "size-1.5 shrink-0 rounded-full",
                                  statusStyle[it.status]
                                )}
                                title={statusLabel[it.status]}
                              />
                              {href ? (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="shrink-0 font-mono text-[11px] text-teal transition-colors hover:text-teal-soft"
                                >
                                  {it.id}
                                </a>
                              ) : (
                                <span className="shrink-0 font-mono text-[11px] text-muted">
                                  {it.id}
                                </span>
                              )}
                              <span className="min-w-0 flex-1 truncate text-[13px] text-fg/85">
                                {it.title}
                              </span>
                              <span className="shrink-0 text-[10px] uppercase tracking-wide text-muted/60">
                                {it.type}
                              </span>
                              {it.points > 0 && (
                                <span className="shrink-0 rounded border border-line bg-panel-2 px-1.5 py-0.5 font-mono text-[10px] text-muted">
                                  {it.points} pt{it.points !== 1 ? "s" : ""}
                                </span>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    )}

                    {unknown.length > 0 && (
                      <div className="mt-2">
                        <TicketChips tickets={unknown} />
                      </div>
                    )}
                  </div>
                )
              })()}
          </div>
        </div>

        {w.flagship ? (
          <>
            <BorderBeam size={140} duration={9} colorFrom={a.from} colorTo={a.to} />
            <BorderBeam
              size={140}
              duration={9}
              delay={4.5}
              colorFrom="#8b7cf6"
              colorTo={a.from}
            />
          </>
        ) : (
          <BorderBeam size={140} duration={11} colorFrom={a.from} colorTo={a.to} />
        )}
      </motion.div>
    </motion.div>
  )
}

export function WeeklyLog() {
  const groups = groupByMonth(weeks)
  const [active, setActive] = useState<WeekEntry | null>(null)

  return (
    <section className="relative mx-auto max-w-4xl px-6 pb-24 pt-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden">
        <DotPattern
          className="[mask-image:radial-gradient(480px_circle_at_center,white,transparent)] opacity-40"
          width={26}
          height={26}
        />
      </div>

      {/* Header */}
      <BlurFade inView delay={0.05}>
        <Eyebrow className="mb-4">Week by week</Eyebrow>
        <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          The Friday rundown.
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Every week since joining AIM, reconstructed from the actual commit
          history: what shipped, which tickets it closed, and which repos it
          touched. Click any week for the full commit-level breakdown. Newest
          first.
        </p>
      </BlurFade>

      {/* Summary strip */}
      <BlurFade inView delay={0.12}>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(
            [
              {
                icon: CalendarDays,
                value: weeklyStats.activeWeeks,
                label: "Weeks logged",
                ac: "gold",
              },
              {
                icon: Ticket,
                value: weeklyStats.tickets,
                label: "Tickets delivered",
                ac: "teal",
              },
              {
                icon: GitPullRequest,
                value: weeklyStats.prs,
                label: "PRs merged",
                ac: "violet",
              },
              {
                icon: CalendarRange,
                span: weeklyStats.span,
                label: "Active span",
                ac: "gold",
              },
            ] as {
              icon: typeof CalendarDays
              value?: number
              span?: string
              label: string
              ac: Accent
            }[]
          ).map((s) => {
            const a = accent[s.ac]
            const Icon = s.icon
            const spanParts = s.span?.split(" - ")
            return (
              <MagicCard
                key={s.label}
                className="rounded-2xl"
                gradientFrom={a.from}
                gradientTo={a.to}
                gradientColor="#12161f"
                gradientOpacity={0.5}
              >
                <div className="p-5">
                  <span
                    className={cn(
                      "inline-flex size-8 items-center justify-center rounded-lg border",
                      a.chip,
                    )}
                  >
                    <Icon className="size-4" />
                  </span>

                  {spanParts ? (
                    <div className="mt-3 font-mono text-lg font-semibold leading-tight tracking-tight text-fg">
                      <div>{spanParts[0]}</div>
                      <div className="text-muted">
                        <span style={{ color: a.from }}>→</span> {spanParts[1]}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                      <NumberTicker value={s.value ?? 0} className="text-fg" />
                    </div>
                  )}

                  <div className="mt-1.5 text-xs font-medium text-muted">
                    {s.label}
                  </div>
                </div>
              </MagicCard>
            )
          })}
        </div>
      </BlurFade>

      {/* Timeline */}
      <div className="relative mt-12">
        {/* the rail */}
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-gold/40 via-line to-transparent" />

        {groups.map((group, gi) => (
          <div key={group.month} className="relative">
            {/* month label */}
            <BlurFade inView delay={0.05}>
              <div className="mb-5 flex items-center gap-3 pt-2">
                <span className="relative z-10 -ml-px flex size-4 items-center justify-center">
                  <span className="size-2 rounded-full bg-fg/40 ring-4 ring-bg" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {group.month}
                </span>
              </div>
            </BlurFade>

            <div className="space-y-5 pb-8 pl-8">
              {group.entries.map((w, i) => {
                const a = accent[accentFor(w.program)]
                return (
                  <BlurFade
                    key={w.ending}
                    inView
                    delay={0.05 + Math.min(i, 4) * 0.06}
                  >
                    <div className="relative">
                      {/* node on the rail */}
                      <span
                        className={cn(
                          "absolute -left-[33px] top-6 z-10 flex size-3.5 items-center justify-center rounded-full border ring-4 ring-bg",
                          a.node
                        )}
                      >
                        <span className={cn("size-1.5 rounded-full", a.dot)} />
                      </span>
                      {/* date label */}
                      <div className="mb-2 font-mono text-xs text-muted">
                        {w.label}
                        <span className="text-muted/50">
                          {" "}
                          · {w.ending.slice(0, 4)}
                        </span>
                      </div>
                      <WeekCard w={w} onOpen={() => setActive(w)} />
                    </div>
                  </BlurFade>
                )
              })}
            </div>

            {gi === groups.length - 1 && (
              <div className="pl-8 font-mono text-xs text-muted/60">
                joined AIM · 14 Nov 2025
              </div>
            )}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <WeekDetailModal
            key={active.ending}
            w={active}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
