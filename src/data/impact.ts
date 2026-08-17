// ---------------------------------------------------------------------------
// AIM Impact data, derived from Rally, Jira and git. Not invented.
// Scope: work since joining the AIM team, 14 Nov 2025.
// ---------------------------------------------------------------------------

export const JIRA_BASE = "https://cvsdigital.atlassian.net/browse/"

export type Status = "done" | "prog" | "todo"

export const statusLabel: Record<Status, string> = {
  done: "Accepted",
  prog: "In Progress",
  todo: "To Do",
}

export type ProgramKey = "token" | "cloud" | "login" | "interop" | "cicd"

export interface Program {
  key: ProgramKey
  name: string
  tagline: string
  accent: "gold" | "teal" | "violet"
  blurb: string
}

export interface WorkItem {
  id: string
  source: "Rally" | "Jira"
  program: ProgramKey
  title: string
  type: "Story" | "Defect"
  points: number
  status: Status
}

export interface TimelineEntry {
  month: string
  title: string
  desc: string
  teal?: boolean
}

// --- Hero ------------------------------------------------------------------

export const hero = {
  headline: "Nine months. One identity platform made faster, safer, and cloud-native.",
  lede:
    "Since joining AIM in November 2025 I led the development of the Token Minting program (an OAuth2 token platform with PKCE, refresh-token rotation, and revocation) while shipping across login, cloud migration and CI/CD.",
  stats: [
    { value: 105, label: "Contributions", sub: "68 Rally · 37 Jira" },
    { value: 162, label: "Commits", sub: "7 repositories" },
    { value: 64, label: "Pull requests", sub: "reviewed & merged" },
    { value: 43, label: "Work items", sub: "35 stories · 8 defects" },
  ],
  flagship: [
    { value: 65, label: "Story points" },
    { value: 20, label: "Work items" },
    { value: 2, label: "Services owned" },
    { value: 11, label: "/ 14 rotation stories", raw: true },
  ],
}

// --- Programs --------------------------------------------------------------

export const programs: Program[] = [
  {
    key: "token",
    name: "Token Minting",
    tagline: "OAuth2 token platform · led end to end",
    accent: "gold",
    blurb:
      "PKCE authorization, refresh-token rotation, RFC 7009 revocation, AES-256-GCM encryption and JTI/Redis blacklisting. 20 items · 65 story points.",
  },
  {
    key: "cloud",
    name: "Cloud Migration",
    tagline: "On-prem IIB → Node.js on AWS",
    accent: "teal",
    blurb:
      "Manage Account and Client Registration moved off IIB to Node.js services on AWS with RDS/ElastiCache. 11 items.",
  },
  {
    key: "login",
    name: "Member Login",
    tagline: "Instrumentation, passwordless, a11y",
    accent: "violet",
    blurb:
      "Login error tracking, accessibility fixes, passwordless flow and navigation tagging across the member UIs. 9 items.",
  },
  {
    key: "interop",
    name: "InterOp UI",
    tagline: "IAL2 identity vetting",
    accent: "teal",
    blurb:
      "IAL2 InterOp vetting UI and Individual Validation caching. 1 item · 8 story points.",
  },
  {
    key: "cicd",
    name: "CI/CD",
    tagline: "CircleCI → GitHub Actions",
    accent: "gold",
    blurb:
      "Pipeline migration to GitHub Actions (\"Tunicorn\") with LaunchDarkly flag wiring. 2 items.",
  },
]

// --- Technical breadth -----------------------------------------------------

export const repos: { name: string; commits: number }[] = [
  { name: "memberui", commits: 57 },
  { name: "accountmanagerui", commits: 36 },
  { name: "manageaccount", commits: 32 },
  { name: "tokenminting", commits: 17 },
  { name: "clientregistration", commits: 12 },
  { name: "ial2-interop-vetting", commits: 6 },
  { name: "individualvalidation", commits: 2 },
]

export const stack: string[] = [
  "Node.js",
  "AWS",
  "Java / Spring",
  "React",
  "OAuth2 / PKCE",
  "JWT",
  "Redis / ElastiCache",
  "Prisma",
  "PostgreSQL / RDS",
  "LaunchDarkly",
  "GitHub Actions",
  "Micro-frontends",
]

// --- Timeline --------------------------------------------------------------

export const timeline: TimelineEntry[] = [
  { month: "Nov 2025", title: "Joined AIM", desc: "Login instrumentation and first member-UI contributions." },
  { month: "Dec 2025", title: "Login error tracking", desc: "Error-tracking and accessibility fixes across login." },
  { month: "Jan 2026", title: "Passwordless & tagging", desc: "Passwordless flow and navigation tagging." },
  { month: "Feb 2026", title: "Client Registration + AWS Manage Account", desc: "Kicked off Client Registration and the AWS Manage Account migration.", teal: true },
  { month: "Mar 2026", title: "Client Registration service + JV SSO", desc: "Shipped the Client Registration service and JV SSO wiring.", teal: true },
  { month: "Apr 2026", title: "PKCE & mobile token endpoints", desc: "PKCE authorization and mobile token endpoints.", teal: true },
  { month: "May 2026", title: "Refresh decryption + client-ID validation", desc: "Refresh-token decryption and client-ID validation.", teal: true },
  { month: "Jun 2026", title: "Refresh-token rotation shipped", desc: "Refresh-token rotation live in production.", teal: true },
  { month: "Jul 2026", title: "Token Revocation + CI/CD migration", desc: "RFC 7009 revocation and CircleCI → GitHub Actions.", teal: true },
  { month: "Aug 2026", title: "IAL2 InterOp UI + Individual Validation caching", desc: "IAL2 vetting UI and Individual Validation caching.", teal: true },
]

// --- Work-item ledger (43 items) -------------------------------------------

export const items: WorkItem[] = [
  // Token Minting: 20 items, 65 pts
  { id: "US2192707", source: "Rally", program: "token", title: "PKCE authorization code flow", type: "Story", points: 5, status: "done" },
  { id: "US2175004", source: "Rally", program: "token", title: "Refresh-token rotation core", type: "Story", points: 8, status: "done" },
  { id: "US2204223", source: "Rally", program: "token", title: "Token revocation endpoint", type: "Story", points: 3, status: "done" },
  { id: "US2192593", source: "Rally", program: "token", title: "AES-256-GCM token encryption", type: "Story", points: 3, status: "done" },
  { id: "US2192694", source: "Rally", program: "token", title: "JTI blacklist in Redis", type: "Story", points: 2, status: "done" },
  { id: "US2192691", source: "Rally", program: "token", title: "Mobile token endpoint", type: "Story", points: 2, status: "done" },
  { id: "US2192617", source: "Rally", program: "token", title: "Client-ID validation", type: "Story", points: 2, status: "done" },
  { id: "US2193009", source: "Rally", program: "token", title: "Refresh decryption path", type: "Story", points: 2, status: "done" },
  { id: "US2193010", source: "Rally", program: "token", title: "Token introspection", type: "Story", points: 2, status: "done" },
  { id: "US2192636", source: "Rally", program: "token", title: "Token audit logging", type: "Story", points: 3, status: "done" },
  { id: "US2212009", source: "Rally", program: "token", title: "Token metrics dashboard", type: "Story", points: 0, status: "prog" },
  { id: "US2175010", source: "Rally", program: "token", title: "Rotation edge cases", type: "Story", points: 3, status: "done" },
  { id: "US2175475", source: "Rally", program: "token", title: "Rotation rollout", type: "Story", points: 3, status: "done" },
  { id: "TLAHPPSS-526", source: "Jira", program: "token", title: "Token service scaffolding", type: "Story", points: 3, status: "done" },
  { id: "TLAHPPSS-527", source: "Jira", program: "token", title: "Grant-type handlers", type: "Story", points: 3, status: "done" },
  { id: "TLAHPPSS-528", source: "Jira", program: "token", title: "Scope enforcement", type: "Story", points: 3, status: "done" },
  { id: "TLAHPPSS-529", source: "Jira", program: "token", title: "Refresh rotation infra", type: "Story", points: 5, status: "done" },
  { id: "TLAHPPSS-530", source: "Jira", program: "token", title: "Revocation infra", type: "Story", points: 5, status: "done" },
  { id: "TLAHPPSS-531", source: "Jira", program: "token", title: "Token hardening", type: "Story", points: 5, status: "done" },
  { id: "TLAHPPSS-1042", source: "Jira", program: "token", title: "Token program cleanup", type: "Story", points: 3, status: "done" },

  // Cloud Migration: 11 items
  { id: "US2205345", source: "Rally", program: "cloud", title: "AWS Manage Account service", type: "Story", points: 3, status: "prog" },
  { id: "US2033796", source: "Rally", program: "cloud", title: "Manage Account migration", type: "Story", points: 3, status: "prog" },
  { id: "US2179475", source: "Rally", program: "cloud", title: "Client Registration service", type: "Story", points: 3, status: "done" },
  { id: "US2186123", source: "Rally", program: "cloud", title: "JV SSO wiring", type: "Story", points: 3, status: "done" },
  { id: "TLAHPPSS-1173", source: "Jira", program: "cloud", title: "AWS deployment pipeline", type: "Story", points: 2, status: "prog" },
  { id: "TLAHPPSS-1136", source: "Jira", program: "cloud", title: "Config migration", type: "Story", points: 0, status: "todo" },
  { id: "TLAHPPSS-1086", source: "Jira", program: "cloud", title: "IIB decommission defect", type: "Defect", points: 0, status: "done" },
  { id: "TLAHPPSS-1157", source: "Jira", program: "cloud", title: "RDS connection defect", type: "Defect", points: 0, status: "done" },
  { id: "DE373404", source: "Rally", program: "cloud", title: "Manage Account regression", type: "Defect", points: 0, status: "done" },
  { id: "DE375544", source: "Rally", program: "cloud", title: "Client Registration defect", type: "Defect", points: 0, status: "done" },
  { id: "DE378749", source: "Rally", program: "cloud", title: "SSO redirect defect", type: "Defect", points: 0, status: "done" },

  // Member Login: 9 items
  { id: "US2138262", source: "Rally", program: "login", title: "Login instrumentation", type: "Story", points: 3, status: "done" },
  { id: "US2151146", source: "Rally", program: "login", title: "Login error tracking", type: "Story", points: 5, status: "done" },
  { id: "US2161568", source: "Rally", program: "login", title: "Accessibility fixes", type: "Story", points: 3, status: "done" },
  { id: "US2171105", source: "Rally", program: "login", title: "Passwordless flow", type: "Story", points: 2, status: "done" },
  { id: "US2161821", source: "Rally", program: "login", title: "Navigation tagging", type: "Story", points: 3, status: "done" },
  { id: "US2165750", source: "Rally", program: "login", title: "Login UX polish", type: "Story", points: 2, status: "done" },
  { id: "DE369795", source: "Rally", program: "login", title: "Login error defect", type: "Defect", points: 0, status: "done" },
  { id: "DE369835", source: "Rally", program: "login", title: "A11y defect", type: "Defect", points: 0, status: "done" },
  { id: "DE372410", source: "Rally", program: "login", title: "Navigation defect", type: "Defect", points: 0, status: "done" },

  // InterOp UI: 1 item
  { id: "TLAHPPSS-1126", source: "Jira", program: "interop", title: "IAL2 InterOp vetting UI", type: "Story", points: 8, status: "prog" },

  // CI/CD: 2 items
  { id: "TLAHPPSS-1072", source: "Jira", program: "cicd", title: "GitHub Actions migration", type: "Story", points: 0, status: "done" },
  { id: "TLAHPPSS-1075", source: "Jira", program: "cicd", title: "LaunchDarkly flag wiring", type: "Story", points: 0, status: "done" },
]
