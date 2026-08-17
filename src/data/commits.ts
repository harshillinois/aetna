// ---------------------------------------------------------------------------
// Real authored-commit log, generated from git across all seven AIM repos
// (author: Harsh Mehta). Every entry is a real commit. Newest first.
// Each commit is bucketed to the Friday its week ends on, so the Weekly Log
// detail view shows exactly what landed that week. Diff stats (files/+/-) come
// straight from `git show --shortstat`. Nothing here is invented.
// ---------------------------------------------------------------------------

export interface Commit {
  /** ISO date the commit was authored. */
  date: string
  /** Short repo name. */
  repo: string
  /** Abbreviated commit hash. */
  hash: string
  /** Commit subject line, verbatim from git. */
  subject: string
  /** PR number if the subject carried one, else null. */
  pr: string | null
  /** Friday (ISO) the commit's week ends on: the key into the Weekly Log. */
  ending: string
  /** Files changed in this commit (git --shortstat). */
  files: number
  /** Lines inserted. */
  add: number
  /** Lines deleted. */
  del: number
}

export const commits: Commit[] = [
  {
    "date": "2026-08-13",
    "repo": "individualvalidation",
    "hash": "cf342b7",
    "subject": "TLAHPPSS-1173: Cache Individual Validation OAuth token calls (60-min TTL) (#38)",
    "pr": "38",
    "ending": "2026-08-14",
    "files": 8,
    "add": 373,
    "del": 68
  },
  {
    "date": "2026-08-12",
    "repo": "ial2-interop-vetting",
    "hash": "b6b2029",
    "subject": "fix(interop): set app-layer CSP so /interop UI renders behind the edge (TLAHPPSS-1126) (#31)",
    "pr": "31",
    "ending": "2026-08-14",
    "files": 2,
    "add": 58,
    "del": 1
  },
  {
    "date": "2026-08-11",
    "repo": "manageaccount",
    "hash": "f6d778c",
    "subject": "Fix prod->prd typo in individualValidationAwsURL (#778)",
    "pr": "778",
    "ending": "2026-08-14",
    "files": 1,
    "add": 1,
    "del": 1
  },
  {
    "date": "2026-08-11",
    "repo": "ial2-interop-vetting",
    "hash": "30827a2",
    "subject": "feat(ui): InterOp login UI micro-frontend (TLAHPPSS-1126) (#30)",
    "pr": "30",
    "ending": "2026-08-14",
    "files": 77,
    "add": 23623,
    "del": 19
  },
  {
    "date": "2026-08-07",
    "repo": "manageaccount",
    "hash": "9a64d05",
    "subject": "TLAHPPSS-1157: Backfill Individual Validation AWS routing (US2033796) to main (#767)",
    "pr": "767",
    "ending": "2026-08-07",
    "files": 17,
    "add": 310,
    "del": 11
  },
  {
    "date": "2026-08-05",
    "repo": "ial2-interop-vetting",
    "hash": "eb97b04",
    "subject": "fix: validate InterOp parameter charsets and harden content generation",
    "pr": null,
    "ending": "2026-08-07",
    "files": 6,
    "add": 201,
    "del": 18
  },
  {
    "date": "2026-08-05",
    "repo": "ial2-interop-vetting",
    "hash": "b1fa08b",
    "subject": "fix: escape HTML via escape-html so the sanitizer is analyzable",
    "pr": null,
    "ending": "2026-08-07",
    "files": 3,
    "add": 22,
    "del": 10
  },
  {
    "date": "2026-08-05",
    "repo": "ial2-interop-vetting",
    "hash": "95dfa99",
    "subject": "fix: unblock the brand logo and close visual gaps with AccountManagerV3",
    "pr": null,
    "ending": "2026-08-07",
    "files": 9,
    "add": 167,
    "del": 35
  },
  {
    "date": "2026-08-05",
    "repo": "ial2-interop-vetting",
    "hash": "61c47d4",
    "subject": "feat: add server-rendered InterOp UI (login, consent, timeout)",
    "pr": null,
    "ending": "2026-08-07",
    "files": 26,
    "add": 3664,
    "del": 25
  },
  {
    "date": "2026-08-04",
    "repo": "manageaccount",
    "hash": "24df1d5",
    "subject": "TLAHPPSS-1086: Wire per-path LaunchDarkly clients for QA multipath (#743)",
    "pr": "743",
    "ending": "2026-08-07",
    "files": 3,
    "add": 74,
    "del": 5
  },
  {
    "date": "2026-08-04",
    "repo": "manageaccount",
    "hash": "0320563",
    "subject": "TLAHPPSS-1086: Wire per-path LaunchDarkly clients for QA multipath",
    "pr": null,
    "ending": "2026-08-07",
    "files": 3,
    "add": 74,
    "del": 5
  },
  {
    "date": "2026-07-29",
    "repo": "tokenminting",
    "hash": "8f409e8",
    "subject": "TLAHPPSS-530: Reject blacklisted/reused refresh token with 400 invalid_grant (#32)",
    "pr": "32",
    "ending": "2026-07-31",
    "files": 9,
    "add": 194,
    "del": 32
  },
  {
    "date": "2026-07-28",
    "repo": "clientregistration",
    "hash": "a122cd3",
    "subject": "Migrate to Tunicorn (#30)",
    "pr": "30",
    "ending": "2026-07-31",
    "files": 24,
    "add": 518,
    "del": 941
  },
  {
    "date": "2026-07-27",
    "repo": "individualvalidation",
    "hash": "355982a",
    "subject": "Migrate to Tunicorn (#35)",
    "pr": "35",
    "ending": "2026-07-31",
    "files": 18,
    "add": 263,
    "del": 235
  },
  {
    "date": "2026-07-24",
    "repo": "tokenminting",
    "hash": "6b56b31",
    "subject": "Migrate to Tunicorn (#31)",
    "pr": "31",
    "ending": "2026-07-24",
    "files": 20,
    "add": 258,
    "del": 270
  },
  {
    "date": "2026-07-22",
    "repo": "tokenminting",
    "hash": "e836a2a",
    "subject": "TLAHPPSS-531: Blacklist old refresh token on rotation (#30)",
    "pr": "30",
    "ending": "2026-07-24",
    "files": 10,
    "add": 555,
    "del": 163
  },
  {
    "date": "2026-07-22",
    "repo": "tokenminting",
    "hash": "b985a96",
    "subject": "TLAHPPSS-1042/528/529: AES-256-GCM token encryption + iss/aud claim validation (#29)",
    "pr": "29",
    "ending": "2026-07-24",
    "files": 13,
    "add": 279,
    "del": 254
  },
  {
    "date": "2026-07-07",
    "repo": "manageaccount",
    "hash": "7aa81bf",
    "subject": "US2033796: Add x-ld-pg-override header to force AWS individual validation flag",
    "pr": null,
    "ending": "2026-07-10",
    "files": 5,
    "add": 93,
    "del": 1
  },
  {
    "date": "2026-07-07",
    "repo": "manageaccount",
    "hash": "7522722",
    "subject": "US2033796: Add x-ld-pg-override header to force AWS individual validation flag (#687)",
    "pr": "687",
    "ending": "2026-07-10",
    "files": 5,
    "add": 93,
    "del": 1
  },
  {
    "date": "2026-07-01",
    "repo": "tokenminting",
    "hash": "eb25b2a",
    "subject": "TLAHPPSS-526 & TLAHPPSS-527: Token revocation endpoints (public + confidential) (#28)",
    "pr": "28",
    "ending": "2026-07-03",
    "files": 16,
    "add": 1230,
    "del": 2332
  },
  {
    "date": "2026-07-01",
    "repo": "manageaccount",
    "hash": "435a5fa",
    "subject": "fix: handle null/invalid sessionKey cookie in CacheManagerInterceptor (#672)",
    "pr": "672",
    "ending": "2026-07-03",
    "files": 2,
    "add": 8,
    "del": 1
  },
  {
    "date": "2026-07-01",
    "repo": "manageaccount",
    "hash": "2e0dbbf",
    "subject": "US2033796: Route Individual Validation to AWS via LD flag (#676)",
    "pr": "676",
    "ending": "2026-07-03",
    "files": 11,
    "add": 203,
    "del": 5
  },
  {
    "date": "2026-06-24",
    "repo": "manageaccount",
    "hash": "bc53137",
    "subject": "fix: handle null/invalid sessionKey cookie in CacheManagerInterceptor",
    "pr": null,
    "ending": "2026-06-26",
    "files": 2,
    "add": 8,
    "del": 1
  },
  {
    "date": "2026-06-24",
    "repo": "manageaccount",
    "hash": "a9c688d",
    "subject": "fix: handle individualProxyIdentifier as object from AWS (#655)",
    "pr": "655",
    "ending": "2026-06-26",
    "files": 2,
    "add": 44,
    "del": 1
  },
  {
    "date": "2026-06-23",
    "repo": "manageaccount",
    "hash": "5a1697d",
    "subject": "fix: handle additionalStatus as both object and array from AWS response (#649)",
    "pr": "649",
    "ending": "2026-06-26",
    "files": 1,
    "add": 33,
    "del": 1
  },
  {
    "date": "2026-06-22",
    "repo": "manageaccount",
    "hash": "ed71d6e",
    "subject": "fix(US2033796): remove dead TokenController and encryptMe per review",
    "pr": null,
    "ending": "2026-06-26",
    "files": 3,
    "add": 42,
    "del": 237
  },
  {
    "date": "2026-06-22",
    "repo": "manageaccount",
    "hash": "9e6139b",
    "subject": "Add missing upsertAccountRiskStatus override to fix CI build",
    "pr": null,
    "ending": "2026-06-26",
    "files": 1,
    "add": 6,
    "del": 0
  },
  {
    "date": "2026-06-22",
    "repo": "manageaccount",
    "hash": "6e39c9b",
    "subject": "US2033796: Add manual override for Individual Validation AWS flag in DEV (#638)",
    "pr": "638",
    "ending": "2026-06-26",
    "files": 3,
    "add": 15,
    "del": 2
  },
  {
    "date": "2026-06-22",
    "repo": "manageaccount",
    "hash": "2d6108e",
    "subject": "fix(US2033796): replace AES/CBC with AES/GCM for cache session-key crypto (#615)",
    "pr": "615",
    "ending": "2026-06-26",
    "files": 4,
    "add": 125,
    "del": 231
  },
  {
    "date": "2026-06-19",
    "repo": "manageaccount",
    "hash": "f666f99",
    "subject": "US2033796: Route Individual Validation to AWS via LD flag (#630)",
    "pr": "630",
    "ending": "2026-06-19",
    "files": 10,
    "add": 67,
    "del": 4
  },
  {
    "date": "2026-06-19",
    "repo": "manageaccount",
    "hash": "9aae052",
    "subject": "chore: remove design/plan docs from branch",
    "pr": null,
    "ending": "2026-06-19",
    "files": 2,
    "add": 0,
    "del": 461
  },
  {
    "date": "2026-06-15",
    "repo": "tokenminting",
    "hash": "614754f",
    "subject": "US2192707: Fix x-sid continuity \u2014 share one session id across initial access + refresh tokens (#26)",
    "pr": "26",
    "ending": "2026-06-19",
    "files": 2,
    "add": 33,
    "del": 0
  },
  {
    "date": "2026-06-15",
    "repo": "tokenminting",
    "hash": "5f6e62b",
    "subject": "US2192707: Refresh token rotation \u2014 new access + refresh token (#24)",
    "pr": "24",
    "ending": "2026-06-19",
    "files": 13,
    "add": 288,
    "del": 37
  },
  {
    "date": "2026-06-15",
    "repo": "tokenminting",
    "hash": "059bece",
    "subject": "US2192707: Bump protobufjs, @protobufjs/utf8, fast-uri to patch Snyk high CVEs (#25)",
    "pr": "25",
    "ending": "2026-06-19",
    "files": 2,
    "add": 21,
    "del": 19
  },
  {
    "date": "2026-06-15",
    "repo": "manageaccount",
    "hash": "fb774ce",
    "subject": "docs(US2033796): design spec for cache encryption CBC->GCM migration",
    "pr": null,
    "ending": "2026-06-19",
    "files": 1,
    "add": 163,
    "del": 0
  },
  {
    "date": "2026-06-15",
    "repo": "manageaccount",
    "hash": "bab07d7",
    "subject": "test(US2033796): cover too-short-but-valid-Base64 decrypt input",
    "pr": null,
    "ending": "2026-06-19",
    "files": 1,
    "add": 12,
    "del": 0
  },
  {
    "date": "2026-06-15",
    "repo": "manageaccount",
    "hash": "8fa6803",
    "subject": "docs(US2033796): implementation plan for cache encryption CBC->GCM",
    "pr": null,
    "ending": "2026-06-19",
    "files": 1,
    "add": 298,
    "del": 0
  },
  {
    "date": "2026-06-15",
    "repo": "manageaccount",
    "hash": "0d1fe1b",
    "subject": "fix(US2033796): use AES/GCM/NoPadding for cache session-key crypto",
    "pr": null,
    "ending": "2026-06-19",
    "files": 3,
    "add": 107,
    "del": 30
  },
  {
    "date": "2026-06-15",
    "repo": "clientregistration",
    "hash": "bd8f508",
    "subject": "US2192707: Lower max_refresh_count default from 12 to 10 (#29)",
    "pr": "29",
    "ending": "2026-06-19",
    "files": 9,
    "add": 29,
    "del": 13
  },
  {
    "date": "2026-06-08",
    "repo": "tokenminting",
    "hash": "d863ccc",
    "subject": "US2192695: Fix Redis IAM token expiry \u2014 proactive refresh every 12 min (#23)",
    "pr": "23",
    "ending": "2026-06-12",
    "files": 3,
    "add": 52,
    "del": 6
  },
  {
    "date": "2026-06-08",
    "repo": "clientregistration",
    "hash": "ae7907c",
    "subject": "Fix RDS IAM token expiry: use dynamic password for pg Pool (#28)",
    "pr": "28",
    "ending": "2026-06-12",
    "files": 1,
    "add": 1,
    "del": 2
  },
  {
    "date": "2026-06-05",
    "repo": "clientregistration",
    "hash": "17d6549",
    "subject": "US2212009: Add UUID primary key to databasechangelog + fix migration CI (#27)",
    "pr": "27",
    "ending": "2026-06-05",
    "files": 2,
    "add": 22,
    "del": 1
  },
  {
    "date": "2026-06-03",
    "repo": "tokenminting",
    "hash": "9ccd31b",
    "subject": "Fix ElastiCache IAM auth: presign with cache name, not DNS hostname (#21)",
    "pr": "21",
    "ending": "2026-06-05",
    "files": 4,
    "add": 24,
    "del": 9
  },
  {
    "date": "2026-06-03",
    "repo": "clientregistration",
    "hash": "b6b7bab",
    "subject": "Fix Snyk critical/high vulns: bump axios override to 1.16.1 (#23)",
    "pr": "23",
    "ending": "2026-06-05",
    "files": 2,
    "add": 31,
    "del": 5
  },
  {
    "date": "2026-06-03",
    "repo": "clientregistration",
    "hash": "9ca7850",
    "subject": "fix: use Prisma pg driver adapter for RDS IAM auth and resolve Snyk vulns (#22)",
    "pr": "22",
    "ending": "2026-06-05",
    "files": 3,
    "add": 265,
    "del": 50
  },
  {
    "date": "2026-06-02",
    "repo": "tokenminting",
    "hash": "2e6cf3d",
    "subject": "US2192694: Refresh token count limit + US2192593: Redis (ElastiCache) integration (#20)",
    "pr": "20",
    "ending": "2026-06-05",
    "files": 18,
    "add": 1075,
    "del": 312
  },
  {
    "date": "2026-05-18",
    "repo": "clientregistration",
    "hash": "93b3f3f",
    "subject": "fix: use URL class to properly encode IAM token in database connection string",
    "pr": null,
    "ending": "2026-05-22",
    "files": 1,
    "add": 5,
    "del": 2
  },
  {
    "date": "2026-05-07",
    "repo": "tokenminting",
    "hash": "24982aa",
    "subject": "Call Client Registration service to validate client ID for PKCE and SPA refresh token endpoints (#18)",
    "pr": "18",
    "ending": "2026-05-08",
    "files": 13,
    "add": 666,
    "del": 140
  },
  {
    "date": "2026-05-07",
    "repo": "memberui",
    "hash": "46a3e7e",
    "subject": "DE378749: Add AWS hostnames to branding map for JV error pages",
    "pr": null,
    "ending": "2026-05-08",
    "files": 1,
    "add": 10,
    "del": 0
  },
  {
    "date": "2026-05-05",
    "repo": "tokenminting",
    "hash": "7ea0dd6",
    "subject": "Add refresh token decryption for PKCE and mobile PKCE token endpoints (#17)",
    "pr": "17",
    "ending": "2026-05-08",
    "files": 7,
    "add": 855,
    "del": 283
  },
  {
    "date": "2026-05-01",
    "repo": "tokenminting",
    "hash": "d490ac9",
    "subject": "Add mobile PKCE token endpoint POST /oauth/mobile/pkce/token (#16)",
    "pr": "16",
    "ending": "2026-05-01",
    "files": 10,
    "add": 860,
    "del": 3
  },
  {
    "date": "2026-04-28",
    "repo": "tokenminting",
    "hash": "bd66c3a",
    "subject": "Add PKCE support for user access tokens (RFC 7636) (#14)",
    "pr": "14",
    "ending": "2026-05-01",
    "files": 25,
    "add": 3901,
    "del": 26
  },
  {
    "date": "2026-04-28",
    "repo": "memberui",
    "hash": "f550660",
    "subject": "[Embarkers] Use contains-based env matching for API path resolution",
    "pr": null,
    "ending": "2026-05-01",
    "files": 1,
    "add": 17,
    "del": 15
  },
  {
    "date": "2026-04-28",
    "repo": "memberui",
    "hash": "e549dae",
    "subject": "[Embarkers] Use contains-based env matching for API path resolution",
    "pr": null,
    "ending": "2026-05-01",
    "files": 1,
    "add": 17,
    "del": 15
  },
  {
    "date": "2026-04-21",
    "repo": "manageaccount",
    "hash": "b140a4e",
    "subject": "[Embarkers] Revert InboundSSOController to simplify domain resolution logic (#369)",
    "pr": "369",
    "ending": "2026-04-24",
    "files": 1,
    "add": 3,
    "del": 5
  },
  {
    "date": "2026-04-21",
    "repo": "manageaccount",
    "hash": "9657536",
    "subject": "[Embarkers] Revert InboundSSOController to simplify domain resolution logic",
    "pr": null,
    "ending": "2026-04-24",
    "files": 1,
    "add": 7,
    "del": 18
  },
  {
    "date": "2026-04-21",
    "repo": "manageaccount",
    "hash": "74cf151",
    "subject": "[Embarkers] Refactor InboundSSOController to simplify domain source resolution by removing partner name check (#371)",
    "pr": "371",
    "ending": "2026-04-24",
    "files": 1,
    "add": 1,
    "del": 1
  },
  {
    "date": "2026-04-21",
    "repo": "manageaccount",
    "hash": "2795bc8",
    "subject": "[Embarkers] Refactor InboundSSOController to simplify domain source resolution by removing partner name check",
    "pr": null,
    "ending": "2026-04-24",
    "files": 1,
    "add": 1,
    "del": 1
  },
  {
    "date": "2026-04-15",
    "repo": "tokenminting",
    "hash": "3c2deab",
    "subject": "Implement refresh token decryption and decryption error scenarios (#11)",
    "pr": "11",
    "ending": "2026-04-17",
    "files": 13,
    "add": 393,
    "del": 27
  },
  {
    "date": "2026-04-13",
    "repo": "memberui",
    "hash": "e16834c",
    "subject": "Add override environment functionality for redirect URLs in InboundSSO component",
    "pr": null,
    "ending": "2026-04-17",
    "files": 1,
    "add": 15,
    "del": 3
  },
  {
    "date": "2026-04-13",
    "repo": "memberui",
    "hash": "df42398",
    "subject": "Revert \"[Embarkers] Add override environment functionality for redirect URLs in InboundSSO component\"",
    "pr": null,
    "ending": "2026-04-17",
    "files": 2,
    "add": 4,
    "del": 16
  },
  {
    "date": "2026-04-13",
    "repo": "manageaccount",
    "hash": "12b3e25",
    "subject": "Enhance redirect URL handling in AccountManagerHelper for JV domains. Added logic to append qaredir for correct domain redirection after PKCE token exchange. Updated redirect URL generation to improve cross-domain compatibility.",
    "pr": null,
    "ending": "2026-04-17",
    "files": 1,
    "add": 11,
    "del": 1
  },
  {
    "date": "2026-04-08",
    "repo": "manageaccount",
    "hash": "d8a2835",
    "subject": "[Embarkers] Enhance domain resolution in InboundSSOController to utilize partner name from claims for redirect URL generation. (#318)",
    "pr": "318",
    "ending": "2026-04-10",
    "files": 1,
    "add": 21,
    "del": 7
  },
  {
    "date": "2026-04-08",
    "repo": "manageaccount",
    "hash": "70cdca3",
    "subject": "Refactor domain resolution in AccountManagerHelper and update InboundSSOController and RegistrationController to use request.getServerName() for redirect URL generation (#294)",
    "pr": "294",
    "ending": "2026-04-10",
    "files": 2,
    "add": 0,
    "del": 53
  },
  {
    "date": "2026-04-03",
    "repo": "memberui",
    "hash": "76a7af2",
    "subject": "Enhance APIC URL handling to include new domains for QA and Production environments",
    "pr": null,
    "ending": "2026-04-03",
    "files": 1,
    "add": 6,
    "del": 4
  },
  {
    "date": "2026-04-02",
    "repo": "memberui",
    "hash": "c7332f0",
    "subject": "Refactor APIC URL handling to support JV domain detection. Introduce APIC_JV_URLS for environment-specific URLs and update getAPICTokenUrl and getAWSUrl functions to utilize the new configuration.",
    "pr": null,
    "ending": "2026-04-03",
    "files": 2,
    "add": 18,
    "del": 2
  },
  {
    "date": "2026-04-02",
    "repo": "memberui",
    "hash": "c44f2b0",
    "subject": "Update SecurityToken to conditionally set withCredentials based on JV domain detection",
    "pr": null,
    "ending": "2026-04-03",
    "files": 1,
    "add": 6,
    "del": 2
  },
  {
    "date": "2026-04-02",
    "repo": "memberui",
    "hash": "8826fb3",
    "subject": "Enhance error handling in InboundSSO component by adding try-catch for token generation and refining redirection logic. Ensure loading state is managed correctly on errors and improve conditions for handling redirect URLs.",
    "pr": null,
    "ending": "2026-04-03",
    "files": 1,
    "add": 17,
    "del": 4
  },
  {
    "date": "2026-04-01",
    "repo": "manageaccount",
    "hash": "6145829",
    "subject": "Refactor domain resolution in AccountManagerHelper to improve compatibility with AWS backend. Updated InboundSSOController and RegistrationController to utilize the new resolveClientDomain method for generating redirect URLs, enhancing the handling of client domains from request headers.",
    "pr": null,
    "ending": "2026-04-03",
    "files": 3,
    "add": 31,
    "del": 5
  },
  {
    "date": "2026-03-31",
    "repo": "memberui",
    "hash": "664932c",
    "subject": "Refactor InboundSSO and related components to streamline login_hint handling and improve redirection logic. Removed outdated bounce relay logic, ensured cookies are sent with credentials, and enhanced error handling for IBSSO failures. Updated domain checks for consistency across components.",
    "pr": null,
    "ending": "2026-04-03",
    "files": 4,
    "add": 36,
    "del": 130
  },
  {
    "date": "2026-03-31",
    "repo": "manageaccount",
    "hash": "dc255f9",
    "subject": "Refactor domain resolution in AccountManagerHelper and update InboundSSOController and RegistrationController to use request.getServerName() for redirect URL generation. Removed obsolete resolveClientDomain method and related comments for cleaner code.",
    "pr": null,
    "ending": "2026-04-03",
    "files": 3,
    "add": 5,
    "del": 84
  },
  {
    "date": "2026-03-27",
    "repo": "memberui",
    "hash": "fefece9",
    "subject": "Embarkers changes for DE375544: Refactor InboundSSO component to enhance login_hint handling for JV domains. Updated logic to utilize SameSite cookie behavior and improved redirection flow for missing login_hint parameters.",
    "pr": null,
    "ending": "2026-03-27",
    "files": 1,
    "add": 17,
    "del": 8
  },
  {
    "date": "2026-03-27",
    "repo": "memberui",
    "hash": "a326c71",
    "subject": "Embarkers changes for DE375544: Refactor InboundSSO component to improve handling of login_hint for JV domains. Removed unnecessary bounce relay logic and ensured cookies are sent with credentials. Enhanced error handling for IBSSO failures and added fallback for redirect URLs.",
    "pr": null,
    "ending": "2026-03-27",
    "files": 1,
    "add": 29,
    "del": 24
  },
  {
    "date": "2026-03-23",
    "repo": "memberui",
    "hash": "9b86ab9",
    "subject": "Embarkers Changes for DE375544: Refactor InboundSSO component to enhance login hint handling and security token generation. Implemented relayLoginHintToJV function for improved redirection and updated security token requests to handle cross-site calls appropriately for JV domains.",
    "pr": null,
    "ending": "2026-03-27",
    "files": 2,
    "add": 74,
    "del": 27
  },
  {
    "date": "2026-03-23",
    "repo": "manageaccount",
    "hash": "83ef52a",
    "subject": "Embarkers changes for DE375544 (#272)",
    "pr": "272",
    "ending": "2026-03-27",
    "files": 3,
    "add": 84,
    "del": 5
  },
  {
    "date": "2026-03-19",
    "repo": "memberui",
    "hash": "92c7fd0",
    "subject": "Embarkers changes for US2186123 & DE375544: Implement conditional security token generation and cookie handling for JV domains in InboundSSO component",
    "pr": null,
    "ending": "2026-03-20",
    "files": 2,
    "add": 36,
    "del": 18
  },
  {
    "date": "2026-03-18",
    "repo": "memberui",
    "hash": "c32ee85",
    "subject": "Implement conditional security token generation for JV domains in InboundSSO component",
    "pr": null,
    "ending": "2026-03-20",
    "files": 1,
    "add": 14,
    "del": 4
  },
  {
    "date": "2026-03-18",
    "repo": "memberui",
    "hash": "5535988",
    "subject": "Refactor InboundSSO component to remove legacy security token generation for JV domains and streamline cookie handling for login hints",
    "pr": null,
    "ending": "2026-03-20",
    "files": 1,
    "add": 11,
    "del": 23
  },
  {
    "date": "2026-03-18",
    "repo": "manageaccount",
    "hash": "20e3c63",
    "subject": "Add cross-domain fallback for login_hint cookie handling in InboundSSOController (#269)",
    "pr": "269",
    "ending": "2026-03-20",
    "files": 1,
    "add": 7,
    "del": 0
  },
  {
    "date": "2026-03-18",
    "repo": "clientregistration",
    "hash": "dd9d2af",
    "subject": "Add PUT endpoint for updating client registration and related functionality (#9)",
    "pr": "9",
    "ending": "2026-03-20",
    "files": 11,
    "add": 593,
    "del": 1
  },
  {
    "date": "2026-03-16",
    "repo": "memberui",
    "hash": "088d4e4",
    "subject": "Embarkers changes for DE375544",
    "pr": null,
    "ending": "2026-03-20",
    "files": 3,
    "add": 48,
    "del": 28
  },
  {
    "date": "2026-03-12",
    "repo": "memberui",
    "hash": "58fc523",
    "subject": "Refactor getXQAPath to getAPIPath and update axios request interceptor to use 'X-API-Path' header",
    "pr": null,
    "ending": "2026-03-13",
    "files": 1,
    "add": 4,
    "del": 5
  },
  {
    "date": "2026-03-12",
    "repo": "memberui",
    "hash": "1cea794",
    "subject": "Embarkers Changes for US2186123: Update header key in axios request interceptor from 'x-qa-path' to 'X-API-path'",
    "pr": null,
    "ending": "2026-03-13",
    "files": 1,
    "add": 1,
    "del": 1
  },
  {
    "date": "2026-03-11",
    "repo": "tokenminting",
    "hash": "838ac37",
    "subject": "Add dummy login application for OAuth2.0 testing (#8)",
    "pr": "8",
    "ending": "2026-03-13",
    "files": 20,
    "add": 2061,
    "del": 39
  },
  {
    "date": "2026-03-11",
    "repo": "memberui",
    "hash": "ea4ba33",
    "subject": "Embarkers changes for US2186123: Add QA environment path to TransactionIdConfig",
    "pr": null,
    "ending": "2026-03-13",
    "files": 1,
    "add": 1,
    "del": 0
  },
  {
    "date": "2026-03-11",
    "repo": "memberui",
    "hash": "42dde94",
    "subject": "Changes for US2186123: Add X-QA-Path header to requests based on environment from localStorage",
    "pr": null,
    "ending": "2026-03-13",
    "files": 1,
    "add": 23,
    "del": 0
  },
  {
    "date": "2026-03-06",
    "repo": "clientregistration",
    "hash": "a52664b",
    "subject": "Enhance local development script to support database initialization and remove .env file dependency (#8)",
    "pr": "8",
    "ending": "2026-03-06",
    "files": 1,
    "add": 11,
    "del": 1
  },
  {
    "date": "2026-03-03",
    "repo": "clientregistration",
    "hash": "dbc55e1",
    "subject": "Update project to integrate Prisma for database management and enhance client registration features + implement /authenticate endpoint (#7)",
    "pr": "7",
    "ending": "2026-03-06",
    "files": 34,
    "add": 1535,
    "del": 1409
  },
  {
    "date": "2026-03-02",
    "repo": "clientregistration",
    "hash": "f12a277",
    "subject": "Align implementation with confluence spec and add comprehensive test coverage + some bug squashing (#6)",
    "pr": "6",
    "ending": "2026-03-06",
    "files": 16,
    "add": 1153,
    "del": 160
  },
  {
    "date": "2026-02-24",
    "repo": "clientregistration",
    "hash": "dbf3e2b",
    "subject": "US2175010: Mock RETRIEVE operation in Client Registration service (#2)",
    "pr": "2",
    "ending": "2026-02-27",
    "files": 20,
    "add": 1535,
    "del": 35
  },
  {
    "date": "2026-02-18",
    "repo": "memberui",
    "hash": "6f9da52",
    "subject": "Update environment configuration URLs to use 'health' subdomain for production, QA, QA2, and QA3 environments",
    "pr": null,
    "ending": "2026-02-20",
    "files": 4,
    "add": 24,
    "del": 24
  },
  {
    "date": "2026-02-16",
    "repo": "memberui",
    "hash": "eb7e61a",
    "subject": "Embarkers changes for DE373404",
    "pr": null,
    "ending": "2026-02-20",
    "files": 1,
    "add": 1,
    "del": 1
  },
  {
    "date": "2026-02-16",
    "repo": "memberui",
    "hash": "b27b5de",
    "subject": "Embarkers changes for DE373404",
    "pr": null,
    "ending": "2026-02-20",
    "files": 1,
    "add": 4,
    "del": 2
  },
  {
    "date": "2026-02-16",
    "repo": "memberui",
    "hash": "073fa1a",
    "subject": "Update InboundSSO to include credentials in cookie retrieval request",
    "pr": null,
    "ending": "2026-02-20",
    "files": 1,
    "add": 1,
    "del": 1
  },
  {
    "date": "2026-02-12",
    "repo": "memberui",
    "hash": "d0dc74e",
    "subject": "Embrakers changes for US2179475",
    "pr": null,
    "ending": "2026-02-13",
    "files": 1,
    "add": 20,
    "del": 4
  },
  {
    "date": "2026-02-03",
    "repo": "accountmanagerui",
    "hash": "a84ed1673",
    "subject": "Genesis changes for DE372412 & DE372410",
    "pr": null,
    "ending": "2026-02-06",
    "files": 2,
    "add": 3,
    "del": 3
  },
  {
    "date": "2026-02-03",
    "repo": "accountmanagerui",
    "hash": "5fb42bea2",
    "subject": "Genesis changes for DE372412 & DE372410",
    "pr": null,
    "ending": "2026-02-06",
    "files": 1,
    "add": 2,
    "del": 2
  },
  {
    "date": "2026-02-02",
    "repo": "accountmanagerui",
    "hash": "9bc3061e2",
    "subject": "Genesis changes for DE369835",
    "pr": null,
    "ending": "2026-02-06",
    "files": 1,
    "add": 2,
    "del": 2
  },
  {
    "date": "2026-02-02",
    "repo": "accountmanagerui",
    "hash": "575dba287",
    "subject": "Genesis Changes for US2161821",
    "pr": null,
    "ending": "2026-02-06",
    "files": 2,
    "add": 68,
    "del": 5
  },
  {
    "date": "2026-01-29",
    "repo": "accountmanagerui",
    "hash": "c31420599",
    "subject": "Genesis changes for US2171105",
    "pr": null,
    "ending": "2026-01-30",
    "files": 1,
    "add": 2,
    "del": 0
  },
  {
    "date": "2026-01-29",
    "repo": "accountmanagerui",
    "hash": "381d1ce34",
    "subject": "[Genesis] Updates adobe tags for login NGA flow",
    "pr": null,
    "ending": "2026-01-30",
    "files": 6,
    "add": 8,
    "del": 38
  },
  {
    "date": "2026-01-28",
    "repo": "accountmanagerui",
    "hash": "693e6760a",
    "subject": "[Genesis] Update adobe tags for login NGA flow",
    "pr": null,
    "ending": "2026-01-30",
    "files": 6,
    "add": 104,
    "del": 1
  },
  {
    "date": "2026-01-22",
    "repo": "accountmanagerui",
    "hash": "7d5429b7c",
    "subject": "Genesis Changes for US2165750 & removal of redundant siteerror changes",
    "pr": null,
    "ending": "2026-01-23",
    "files": 5,
    "add": 2,
    "del": 268
  },
  {
    "date": "2026-01-13",
    "repo": "accountmanagerui",
    "hash": "f0eff54b4",
    "subject": "Genesis changes for US2161568",
    "pr": null,
    "ending": "2026-01-16",
    "files": 3,
    "add": 266,
    "del": 2
  },
  {
    "date": "2026-01-05",
    "repo": "accountmanagerui",
    "hash": "cb552398a",
    "subject": "Genesis changes for mobile tag (forgot password/username)",
    "pr": null,
    "ending": "2026-01-09",
    "files": 1,
    "add": 2,
    "del": 2
  },
  {
    "date": "2026-01-05",
    "repo": "accountmanagerui",
    "hash": "8e65bd69c",
    "subject": "Genesis changes for ahmobile tag defect",
    "pr": null,
    "ending": "2026-01-09",
    "files": 1,
    "add": 2,
    "del": 2
  },
  {
    "date": "2026-01-02",
    "repo": "accountmanagerui",
    "hash": "c52f9ec29",
    "subject": "Genesis changes for DE369795",
    "pr": null,
    "ending": "2026-01-02",
    "files": 2,
    "add": 3,
    "del": 2
  },
  {
    "date": "2026-01-01",
    "repo": "accountmanagerui",
    "hash": "826e5ae9e",
    "subject": "Genesis changes",
    "pr": null,
    "ending": "2026-01-02",
    "files": 1,
    "add": 1,
    "del": 0
  },
  {
    "date": "2025-12-24",
    "repo": "accountmanagerui",
    "hash": "3cf67ac23",
    "subject": "Genesis changes for US2165750",
    "pr": null,
    "ending": "2025-12-26",
    "files": 3,
    "add": 121,
    "del": 106
  },
  {
    "date": "2025-11-27",
    "repo": "accountmanagerui",
    "hash": "65a479c65",
    "subject": "Genesis changes for US2151146",
    "pr": null,
    "ending": "2025-11-28",
    "files": 3,
    "add": 786,
    "del": 121
  },
  {
    "date": "2025-11-24",
    "repo": "accountmanagerui",
    "hash": "6b08891bc",
    "subject": "Genesis changes for US2151146",
    "pr": null,
    "ending": "2025-11-28",
    "files": 5,
    "add": 6,
    "del": 8
  },
  {
    "date": "2025-11-18",
    "repo": "accountmanagerui",
    "hash": "fddb79d62",
    "subject": "Genesis Changes for US2138262",
    "pr": null,
    "ending": "2025-11-21",
    "files": 2,
    "add": 20,
    "del": 4
  },
  {
    "date": "2025-11-17",
    "repo": "accountmanagerui",
    "hash": "7e2bd296b",
    "subject": "Update linkType in trackingConstants to lowercase 'login'",
    "pr": null,
    "ending": "2025-11-21",
    "files": 1,
    "add": 1,
    "del": 1
  },
  {
    "date": "2025-11-17",
    "repo": "accountmanagerui",
    "hash": "36b966dd6",
    "subject": "Genesis Changes for US2138262",
    "pr": null,
    "ending": "2025-11-21",
    "files": 1,
    "add": 1,
    "del": 1
  },
  {
    "date": "2025-11-17",
    "repo": "accountmanagerui",
    "hash": "2c56d15ef",
    "subject": "Update linkType in trackingConstants to capitalize 'Login'",
    "pr": null,
    "ending": "2025-11-21",
    "files": 1,
    "add": 1,
    "del": 1
  },
  {
    "date": "2025-11-14",
    "repo": "accountmanagerui",
    "hash": "710e3e96e",
    "subject": "Genesis Changes for US2138262",
    "pr": null,
    "ending": "2025-11-14",
    "files": 4,
    "add": 39,
    "del": 20
  }
]

// De-duplicate near-identical commits (branch commit + squash-merge) by repo +
// normalized subject, and return a week's commits newest-first for the detail view.
export function commitsForWeek(ending: string): Commit[] {
  const seen = new Set<string>()
  const out: Commit[] = []
  for (const c of commits) {
    if (c.ending !== ending) continue
    const key = c.repo + "|" + c.subject.replace(/\s*\(#\d+\)\s*$/, "").trim().toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(c)
  }
  return out
}

// Logical (de-duplicated) commit count for a week.
export function commitCountForWeek(ending: string): number {
  return commitsForWeek(ending).length
}

// Aggregate diff stats for a week (over the de-duplicated commit set).
export function weekDiffStats(ending: string): {
  commits: number
  files: number
  add: number
  del: number
  prs: number
} {
  const cs = commitsForWeek(ending)
  const prs = new Set(cs.filter((c) => c.pr).map((c) => c.pr as string))
  return {
    commits: cs.length,
    files: cs.reduce((n, c) => n + c.files, 0),
    add: cs.reduce((n, c) => n + c.add, 0),
    del: cs.reduce((n, c) => n + c.del, 0),
    prs: prs.size,
  }
}
