// ---------------------------------------------------------------------------
// Weekly rundown: one entry per week-ending-Friday, reconstructed from the
// real commit history across all AIM repos (deduped by logical change).
// Every highlight traces to actual commits, PRs (#NNN) or tickets. Not invented.
// Going forward, a new entry is appended each Friday.
// ---------------------------------------------------------------------------

import type { ProgramKey } from "./impact"

export interface WeekEntry {
  /** Friday the week ends on, ISO. */
  ending: string
  /** Human label, e.g. "Aug 8 - 14". */
  label: string
  /** Month bucket for grouping, e.g. "August 2026". */
  month: string
  /** Primary program: drives the accent colour. */
  program: ProgramKey
  headline: string
  summary: string
  highlights: string[]
  tickets: string[]
  repos: string[]
  /** Logical commits landed that week. */
  commits: number
  /** Flagship weeks get a border-beam highlight. */
  flagship?: boolean
  /** Low-volume weeks render more compactly. */
  quiet?: boolean
}

// Newest first: the manager sees the most recent Friday at the top.
export const weeks: WeekEntry[] = [
  {
    ending: "2026-08-14",
    label: "Aug 8 - 14",
    month: "August 2026",
    program: "interop",
    flagship: true,
    headline: "Shipped the InterOp UI micro-frontend + Individual Validation token cache",
    summary:
      "Two features live in the same week: the IAL2 InterOp login UI as a server-rendered micro-frontend, and a shared OAuth token cache that cuts redundant token calls across Individual Validation.",
    highlights: [
      "Hosted the InterOp UI micro-frontend at /interop, bundled brand fonts, and sharpened login fidelity to match AccountManagerV3 (TLAHPPSS-1126).",
      "Set an app-layer CSP so the /interop UI renders correctly behind the edge: the fix that unblocked the launch.",
      "Built a shared OAuth token cache (60-min TTL, single-flight) and wired it into the CICS, DSV and EDH privapp adapters, masking clientID in cache logs (TLAHPPSS-1173).",
      "Fixed a prod→prd env typo in the Individual Validation AWS URL before it could ship.",
    ],
    tickets: ["TLAHPPSS-1126", "TLAHPPSS-1173"],
    repos: ["ial2-interop-vetting", "individualvalidation", "manageaccount"],
    commits: 4,
  },
  {
    ending: "2026-08-07",
    label: "Aug 1 - 7",
    month: "August 2026",
    program: "interop",
    headline: "Stood up the InterOp vetting UI + per-path LaunchDarkly multipath",
    summary:
      "Created the server-rendered InterOp UI from scratch with a security-first posture, and split LaunchDarkly into per-path clients so QA multipath routing works cleanly.",
    highlights: [
      "Built the first server-rendered InterOp UI (login, consent, timeout screens) with HTML escaped via escape-html and validated parameter charsets.",
      "Wired per-path LaunchDarkly clients for QA multipath routing (TLAHPPSS-1086).",
      "Backfilled Individual Validation AWS routing to main and closed visual gaps against AccountManagerV3 branding (TLAHPPSS-1157, US2033796).",
    ],
    tickets: ["TLAHPPSS-1086", "TLAHPPSS-1157", "US2033796"],
    repos: ["ial2-interop-vetting", "manageaccount"],
    commits: 6,
  },
  {
    ending: "2026-07-31",
    label: "Jul 25 - 31",
    month: "July 2026",
    program: "token",
    headline: "Refresh-token reuse detection + finished the CI/CD migration",
    summary:
      "Closed the last gap in refresh-token security by rejecting reused/blacklisted tokens, and finished migrating the remaining services onto the new GitHub Actions pipeline.",
    highlights: [
      "Rejected blacklisted/reused refresh tokens with 400 invalid_grant: the reuse-detection safeguard on top of rotation (TLAHPPSS-530).",
      "Migrated Client Registration and Individual Validation to Tunicorn (GitHub Actions), embedding Postgres in the test image for integration tests.",
      "Emitted both linux-musl and debian Prisma query engines and cleared SLA-overdue High CVEs via dependency overrides.",
    ],
    tickets: ["TLAHPPSS-530"],
    repos: ["tokenminting", "clientregistration", "individualvalidation"],
    commits: 3,
  },
  {
    ending: "2026-07-24",
    label: "Jul 18 - 24",
    month: "July 2026",
    program: "token",
    flagship: true,
    headline: "Token hardening week: claim validation, rotation blacklist, revocation",
    summary:
      "The single biggest week on the token platform: JWT claim validation, atomic rotation blacklisting in Redis, and revocation enforcement all landed together, plus the Tunicorn CI/CD move.",
    highlights: [
      "Validated iss/aud claims on refresh and issuer on access tokens, with HS256 verify + exp checks on JTI extraction (TLAHPPSS-528/529).",
      "Made rotation atomic with Redis SET NX EX and blacklisted the old refresh token on every rotation via a shared blacklist module (TLAHPPSS-531).",
      "Rejected refresh against revoked:jti:* and required both tokens on the public/confidential revoke endpoints (TLAHPPSS-526/527).",
      "Shipped AES-256-GCM token encryption end-to-end and migrated tokenminting to Tunicorn (TLAHPPSS-1042).",
    ],
    tickets: [
      "TLAHPPSS-526",
      "TLAHPPSS-527",
      "TLAHPPSS-528",
      "TLAHPPSS-529",
      "TLAHPPSS-531",
      "TLAHPPSS-1042",
    ],
    repos: ["tokenminting", "clientregistration", "individualvalidation"],
    commits: 3,
  },
  {
    ending: "2026-07-10",
    label: "Jul 4 - 10",
    month: "July 2026",
    program: "cloud",
    quiet: true,
    headline: "Forced the AWS Individual Validation flag for testing",
    summary:
      "Added an override header so QA could force the AWS Individual Validation path independent of LaunchDarkly targeting.",
    highlights: [
      "Added the x-ld-pg-override header to force the AWS individual-validation flag on demand (US2033796).",
    ],
    tickets: ["US2033796"],
    repos: ["manageaccount"],
    commits: 1,
  },
  {
    ending: "2026-07-03",
    label: "Jun 27 - Jul 3",
    month: "July 2026",
    program: "token",
    headline: "Token revocation endpoints (RFC 7009) went in",
    summary:
      "Delivered both public and confidential revocation endpoints and kept the Individual Validation AWS cutover moving.",
    highlights: [
      "Added a public token revocation endpoint for SPA/Mobile clients (TLAHPPSS-526).",
      "Added a confidential token revocation endpoint for web apps (TLAHPPSS-527).",
      "Continued routing Individual Validation to AWS via LD flag and hardened the sessionKey cookie handling (US2033796).",
    ],
    tickets: ["TLAHPPSS-526", "TLAHPPSS-527", "US2033796"],
    repos: ["tokenminting", "manageaccount"],
    commits: 3,
  },
  {
    ending: "2026-06-26",
    label: "Jun 20 - 26",
    month: "June 2026",
    program: "cloud",
    headline: "Cache encryption CBC→GCM shipped + AWS response hardening",
    summary:
      "Landed the AES/CBC→AES/GCM cache-crypto migration in Manage Account and hardened parsing of the AWS Individual Validation responses.",
    highlights: [
      "Replaced AES/CBC with AES/GCM for cache session-key crypto and removed the dead TokenController per review (US2033796, #615).",
      "Handled additionalStatus as both object and array, and individualProxyIdentifier as an object, from the AWS response.",
      "Added a manual DEV override for the Individual Validation AWS flag and fixed null/invalid sessionKey cookie handling.",
    ],
    tickets: ["US2033796"],
    repos: ["manageaccount"],
    commits: 7,
  },
  {
    ending: "2026-06-19",
    label: "Jun 13 - 19",
    month: "June 2026",
    program: "token",
    flagship: true,
    headline: "Refresh-token rotation live + cache-encryption migration designed",
    summary:
      "Shipped full refresh-token rotation with session-id continuity, and authored the design + implementation for the Manage Account cache-encryption migration.",
    highlights: [
      "Implemented refresh-token rotation, a fresh access + refresh token pair on every use (US2192707, #24).",
      "Fixed x-sid continuity so one session id is shared across the initial access token and every refresh.",
      "Authored the design spec + implementation plan for the cache-encryption CBC→GCM migration and switched to AES/GCM/NoPadding (US2033796).",
      "Routed Individual Validation to AWS via LaunchDarkly flag (#630) and lowered max_refresh_count from 12 to 10.",
    ],
    tickets: ["US2192707", "US2033796"],
    repos: ["tokenminting", "manageaccount", "clientregistration"],
    commits: 10,
  },
  {
    ending: "2026-06-12",
    label: "Jun 6 - 12",
    month: "June 2026",
    program: "token",
    quiet: true,
    headline: "Fixed IAM token expiry for Redis and RDS",
    summary:
      "Stopped intermittent auth failures by proactively refreshing the short-lived IAM tokens both services use to reach ElastiCache and RDS.",
    highlights: [
      "Fixed Redis IAM token expiry with a proactive refresh every 12 minutes (US2192695).",
      "Fixed RDS IAM token expiry by using a dynamic password for the pg Pool.",
    ],
    tickets: ["US2192695"],
    repos: ["tokenminting", "clientregistration"],
    commits: 2,
  },
  {
    ending: "2026-06-05",
    label: "May 30 - Jun 5",
    month: "June 2026",
    program: "token",
    headline: "Redis (ElastiCache) integration + refresh-count limits",
    summary:
      "Connected the token service to ElastiCache with IAM auth and enforced a per-user refresh-token count limit.",
    highlights: [
      "Integrated Redis/ElastiCache and enforced a refresh-token count limit (US2192694, US2192593, #20).",
      "Fixed ElastiCache IAM auth by presigning with the cache name rather than the DNS hostname.",
      "Added a UUID primary key to databasechangelog and fixed the migration CI (US2212009); cleared critical/high Snyk vulns.",
    ],
    tickets: ["US2192694", "US2192593", "US2212009"],
    repos: ["tokenminting", "clientregistration"],
    commits: 5,
  },
  {
    ending: "2026-05-22",
    label: "May 16 - 22",
    month: "May 2026",
    program: "cloud",
    quiet: true,
    headline: "Client Registration on RDS IAM auth + Snyk cleanup",
    summary:
      "Got Client Registration talking to RDS over IAM auth through Prisma, and resolved the outstanding Snyk vulnerabilities.",
    highlights: [
      "Used the Prisma pg driver adapter for RDS IAM auth and resolved Snyk vulns.",
      "Encoded the IAM token in the connection string correctly via the URL class.",
    ],
    tickets: [],
    repos: ["clientregistration"],
    commits: 1,
  },
  {
    ending: "2026-05-08",
    label: "May 2 - 8",
    month: "May 2026",
    program: "token",
    headline: "Cross-service client-ID validation + AWS branding fix",
    summary:
      "Wired the token service to call Client Registration for client-ID validation, and fixed JV error-page branding on the new AWS hostnames.",
    highlights: [
      "Called the Client Registration service to validate client IDs for the PKCE and SPA refresh-token endpoints.",
      "Added refresh-token decryption for the PKCE and mobile PKCE endpoints (#17).",
      "Added AWS hostnames to the branding map so JV error pages render correctly (DE378749).",
    ],
    tickets: ["DE378749"],
    repos: ["tokenminting", "memberui"],
    commits: 3,
  },
  {
    ending: "2026-05-01",
    label: "Apr 25 - May 1",
    month: "May 2026",
    program: "token",
    flagship: true,
    headline: "PKCE landed: SPA + mobile authorization code flow (RFC 7636)",
    summary:
      "The week PKCE went in. Built PKCE support for user access tokens, a dedicated mobile PKCE endpoint, and client-ID validation woven through every refresh path, all with heavy test coverage.",
    highlights: [
      "Added PKCE support for user access tokens per RFC 7636 (#14).",
      "Added the mobile PKCE token endpoint POST /oauth/mobile/pkce/token with a separate controller and skipCookieBinding (US2204223).",
      "Built client-ID validation with a decryption cache and wired it into every refresh flow (SPA, mobile and user token) with a ClientIdMismatchError (US2192636).",
      "Added refresh-token decryption for the PKCE endpoints and consolidated the oauth2Model test suite, fixing 9 pre-existing failures (US2193010).",
    ],
    tickets: ["US2192636", "US2193010", "US2204223"],
    repos: ["tokenminting", "memberui"],
    commits: 3,
  },
  {
    ending: "2026-04-24",
    label: "Apr 18 - 24",
    month: "April 2026",
    program: "login",
    quiet: true,
    headline: "Simplified InboundSSO domain resolution",
    summary:
      "Iterated on the InboundSSO controller's domain-source resolution, simplifying the logic after testing.",
    highlights: [
      "Refactored (and re-tuned) InboundSSOController to simplify domain-source resolution.",
    ],
    tickets: [],
    repos: ["manageaccount"],
    commits: 2,
  },
  {
    ending: "2026-04-17",
    label: "Apr 11 - 17",
    month: "April 2026",
    program: "token",
    headline: "Refresh-token decryption error handling + JV redirect URLs",
    summary:
      "Hardened refresh-token decryption against malformed input and handled JV-domain redirect URLs in Manage Account.",
    highlights: [
      "Implemented refresh-token decryption error scenarios so bad tokens fail cleanly (#11).",
      "Enhanced redirect-URL handling in AccountManagerHelper for JV domains.",
    ],
    tickets: [],
    repos: ["tokenminting", "manageaccount", "memberui"],
    commits: 4,
  },
  {
    ending: "2026-04-10",
    label: "Apr 4 - 10",
    month: "April 2026",
    program: "token",
    headline: "First refresh-token decryption on /oauth/token",
    summary:
      "Implemented refresh-token decryption and validation on the core token endpoint: the first real crypto on the token platform.",
    highlights: [
      "Implemented refresh-token decryption and validation for the /oauth/token endpoint.",
      "Enhanced InboundSSO domain resolution to use the partner name for JV routing.",
    ],
    tickets: [],
    repos: ["tokenminting", "manageaccount"],
    commits: 2,
  },
  {
    ending: "2026-04-03",
    label: "Mar 28 - Apr 3",
    month: "April 2026",
    program: "login",
    headline: "AWS-aware domain resolution + JV APIC URL handling",
    summary:
      "Reworked domain resolution across Manage Account and Member UI to work with the AWS backend, and added JV-domain detection to APIC URL handling.",
    highlights: [
      "Refactored domain resolution in AccountManagerHelper for AWS-backend compatibility.",
      "Introduced APIC_JV_URLS and conditional withCredentials based on JV-domain detection.",
      "Added try/catch error handling around SSO token generation.",
    ],
    tickets: [],
    repos: ["manageaccount", "memberui"],
    commits: 7,
  },
  {
    ending: "2026-03-27",
    label: "Mar 21 - 27",
    month: "March 2026",
    program: "login",
    headline: "Refined login_hint handling in InboundSSO",
    summary:
      "Iterated on login_hint handling across Manage Account and Member UI to fix the JV SSO defect.",
    highlights: [
      "Refactored the InboundSSO component to enhance login_hint handling (DE375544, #272).",
    ],
    tickets: ["DE375544"],
    repos: ["manageaccount", "memberui"],
    commits: 4,
  },
  {
    ending: "2026-03-20",
    label: "Mar 14 - 20",
    month: "March 2026",
    program: "login",
    headline: "JV-domain security tokens + Client Registration PUT endpoint",
    summary:
      "Implemented conditional security-token generation for JV domains and added the update path to the Client Registration service.",
    highlights: [
      "Implemented conditional security-token generation for JV domains in InboundSSO (US2186123, DE375544).",
      "Added a cross-domain fallback for login_hint cookie handling in InboundSSOController (#269).",
      "Added the PUT endpoint for updating client registration (#9).",
    ],
    tickets: ["US2186123", "DE375544"],
    repos: ["clientregistration", "manageaccount", "memberui"],
    commits: 6,
  },
  {
    ending: "2026-03-13",
    label: "Mar 7 - 13",
    month: "March 2026",
    program: "token",
    headline: "Token Minting begins: OAuth2 test harness + X-API-Path",
    summary:
      "Kicked off the Token Minting service with a dummy login app for OAuth2 testing, and added environment-aware API-path routing to Member UI.",
    highlights: [
      "Added a dummy login application for OAuth2.0 testing, the first commit on the Token Minting service (#8).",
      "Added the X-API-Path header and env-based API-path resolution to Member UI requests (US2186123).",
    ],
    tickets: ["US2186123"],
    repos: ["tokenminting", "memberui"],
    commits: 5,
  },
  {
    ending: "2026-03-06",
    label: "Feb 28 - Mar 6",
    month: "March 2026",
    program: "cloud",
    headline: "Client Registration on Prisma, aligned to spec",
    summary:
      "Integrated Prisma for database management in Client Registration, aligned the implementation to the Confluence spec, and added comprehensive test coverage.",
    highlights: [
      "Integrated Prisma for database management and enhanced client registration.",
      "Aligned the implementation with the Confluence spec and added comprehensive test coverage plus bug fixes.",
      "Enhanced the local dev script to support database initialization.",
    ],
    tickets: [],
    repos: ["clientregistration"],
    commits: 3,
  },
  {
    ending: "2026-02-27",
    label: "Feb 21 - 27",
    month: "February 2026",
    program: "cloud",
    quiet: true,
    headline: "Mocked the RETRIEVE operation in Client Registration",
    summary:
      "Stood up the RETRIEVE operation mock in the Client Registration service.",
    highlights: [
      "Mocked the RETRIEVE operation in the Client Registration service (US2175010, #2).",
    ],
    tickets: ["US2175010"],
    repos: ["clientregistration"],
    commits: 1,
  },
  {
    ending: "2026-02-20",
    label: "Feb 14 - 20",
    month: "February 2026",
    program: "login",
    headline: "InboundSSO credentials + production domain cutover",
    summary:
      "Fixed cookie-credential retrieval in InboundSSO and moved environment configs onto the production 'health' subdomain.",
    highlights: [
      "Updated InboundSSO to include credentials in the cookie-retrieval request (DE373404).",
      "Moved environment config URLs to the 'health' subdomain across production, QA and QA2.",
    ],
    tickets: ["DE373404"],
    repos: ["memberui"],
    commits: 3,
  },
  {
    ending: "2026-02-13",
    label: "Feb 7 - 13",
    month: "February 2026",
    program: "cloud",
    quiet: true,
    headline: "Member UI wiring for Client Registration",
    summary:
      "Added the Member UI changes backing the Client Registration work.",
    highlights: [
      "Embarkers changes in Member UI for the Client Registration service (US2179475).",
    ],
    tickets: ["US2179475"],
    repos: ["memberui"],
    commits: 1,
  },
  {
    ending: "2026-02-06",
    label: "Jan 31 - Feb 6",
    month: "February 2026",
    program: "login",
    headline: "Navigation tagging + three login defects cleared",
    summary:
      "Shipped navigation tagging and closed a batch of login/analytics defects.",
    highlights: [
      "Delivered navigation tagging changes (US2161821).",
      "Fixed three defects in one pass (DE369835, DE372410, DE372412).",
    ],
    tickets: ["US2161821", "DE369835", "DE372410", "DE372412"],
    repos: ["accountmanagerui"],
    commits: 3,
  },
  {
    ending: "2026-01-30",
    label: "Jan 24 - 30",
    month: "January 2026",
    program: "login",
    headline: "Passwordless flow + Adobe tags for the login NGA flow",
    summary:
      "Delivered the passwordless flow and updated Adobe analytics tags for the new login NGA flow.",
    highlights: [
      "Implemented the passwordless flow (US2171105).",
      "Updated Adobe tags for the login NGA flow.",
    ],
    tickets: ["US2171105"],
    repos: ["accountmanagerui"],
    commits: 3,
  },
  {
    ending: "2026-01-23",
    label: "Jan 17 - 23",
    month: "January 2026",
    program: "login",
    quiet: true,
    headline: "Login UX polish + dead-code removal",
    summary:
      "Finished login UX polish and removed redundant site-error handling.",
    highlights: [
      "Completed US2165750 and removed redundant siteerror changes.",
    ],
    tickets: ["US2165750"],
    repos: ["accountmanagerui"],
    commits: 1,
  },
  {
    ending: "2026-01-16",
    label: "Jan 10 - 16",
    month: "January 2026",
    program: "login",
    quiet: true,
    headline: "Accessibility fixes on login",
    summary: "Delivered accessibility improvements across the login screens.",
    highlights: ["Accessibility fixes for login (US2161568)."],
    tickets: ["US2161568"],
    repos: ["accountmanagerui"],
    commits: 1,
  },
  {
    ending: "2026-01-09",
    label: "Jan 3 - 9",
    month: "January 2026",
    program: "login",
    quiet: true,
    headline: "Mobile analytics-tag defects",
    summary:
      "Fixed mobile analytics tagging on the forgot-password / forgot-username flows.",
    highlights: [
      "Fixed the ahmobile tag defect and mobile tagging on forgot password/username.",
    ],
    tickets: [],
    repos: ["accountmanagerui"],
    commits: 2,
  },
  {
    ending: "2026-01-02",
    label: "Dec 27 - Jan 2",
    month: "January 2026",
    program: "login",
    quiet: true,
    headline: "Login error defect fix",
    summary: "Closed a login error-handling defect over the New Year.",
    highlights: ["Genesis changes for the login error defect (DE369795)."],
    tickets: ["DE369795"],
    repos: ["accountmanagerui"],
    commits: 2,
  },
  {
    ending: "2025-12-26",
    label: "Dec 20 - 26",
    month: "December 2025",
    program: "login",
    quiet: true,
    headline: "Login UX groundwork",
    summary: "Started the login UX polish work (US2165750).",
    highlights: ["Genesis changes for US2165750."],
    tickets: ["US2165750"],
    repos: ["accountmanagerui"],
    commits: 1,
  },
  {
    ending: "2025-11-28",
    label: "Nov 22 - 28",
    month: "November 2025",
    program: "login",
    quiet: true,
    headline: "Login error tracking kicked off",
    summary: "Began the login error-tracking work (US2151146).",
    highlights: ["Genesis changes for US2151146."],
    tickets: ["US2151146"],
    repos: ["accountmanagerui"],
    commits: 1,
  },
  {
    ending: "2025-11-21",
    label: "Nov 15 - 21",
    month: "November 2025",
    program: "login",
    headline: "First feature: login instrumentation",
    summary:
      "Built on the login instrumentation work, iterating on tracking constants for the login link types.",
    highlights: [
      "Continued login instrumentation and tuned linkType in trackingConstants (US2138262).",
    ],
    tickets: ["US2138262"],
    repos: ["accountmanagerui"],
    commits: 3,
  },
  {
    ending: "2025-11-14",
    label: "Started Nov 14",
    month: "November 2025",
    program: "login",
    headline: "Day one on AIM: first commit",
    summary:
      "Joined the AIM team and landed the first commit: login instrumentation for Account Manager.",
    highlights: [
      "First commit on the team: Genesis changes for login instrumentation (US2138262).",
    ],
    tickets: ["US2138262"],
    repos: ["accountmanagerui"],
    commits: 1,
  },
]

// Reconciled headline totals for the weekly view (git-derived, defensible).
export const weeklyStats = {
  activeWeeks: weeks.length,
  span: "Nov 2025 - Aug 2026",
  tickets: 36,
  prs: 49,
}
