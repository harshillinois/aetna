// ---------------------------------------------------------------------------
// Deep-dive narratives, dug out of the real commit diffs across the mirrored
// repos. Every claim traces to an actual commit, PR, or ticket. Not invented.
// Keyed by week `ending` (matches src/data/weekly.ts). 34 weeks.
// ---------------------------------------------------------------------------

export interface DeepDiveChange {
  title: string
  detail: string
  repo?: string
  ticket?: string
  pr?: string
  files?: string[]
}

export interface DeepDive {
  narrative: string
  changes: DeepDiveChange[]
  impact?: string[]
}

export const deepDives: Record<string, DeepDive> = {
  "2026-08-14": {
    narrative: "This flagship interop week shipped the InterOp login micro-frontend end-to-end and made it actually render behind the platform edge, while cutting redundant OAuth traffic across the Individual Validation service with a shared token cache. It also patched a production hostname typo that would have broken the newly-wired AWS Individual Validation routing.",
    changes: [
      {
        title: "Shared OAuth token cache with 60-min TTL and single-flight",
        detail: "New src/services/tokenCache.ts exposes getCachedToken({cacheKey, fetchToken, log, logKey}) with a Map-based cache, a per-key in-flight promise map for single-flight refresh, a 2s expiry buffer, 2-attempt retry with 500ms delay, and a 3600s fallback when expires_in is absent; cacheKey is composed from authURL|clientID|grantType|scope.",
        repo: "individualvalidation",
        ticket: "TLAHPPSS-1173",
        pr: "38",
        files: ["src/services/tokenCache.ts"],
      },
      {
        title: "Route DSV/CICS/EDH token fetches through the cache",
        detail: "authService.getOAuthToken, cicsAdapter.getTokenForIndividualCall (scope 'APPPII APPPHI', client_credentials), and edhService.getEdbTokenApiToken (Basic base64(clientId:clientSecret) auth) now wrap their axios oauth2/token POST in fetchToken and return the cached accessToken; clientID is masked via maskClientId in the logKey/log output.",
        repo: "individualvalidation",
        ticket: "TLAHPPSS-1173",
        pr: "38",
        files: ["src/services/authService.ts", "src/services/cicsAdapter.ts", "src/services/edhService.ts"],
      },
      {
        title: "App-layer CSP so /interop renders behind the Tunicorn edge",
        detail: "mountInteropUi in src/interopUi.ts now inserts middleware that sets a same-origin Content-Security-Policy (default-src 'self', script-src 'self', style-src 'self' 'unsafe-inline', img-src/font-src 'self' data:, frame-ancestors 'none') before express.static streams, preventing the edge from overlaying its blank-screen default-src 'none' policy.",
        repo: "ial2-interop-vetting",
        ticket: "TLAHPPSS-1126",
        pr: "31",
        files: ["src/interopUi.ts", "test/unit/interopUi.test.ts"],
      },
      {
        title: "InterOp login UI micro-frontend hosted at /interop",
        detail: "Added a React 18 + Vite + TypeScript micro-frontend (LoginScreen/ConsentScreen/TimeoutScreen, EN/provisional-ES, 15-min inactivity timeout) served via mountInteropUi() using express.static from ui/dist, wired in routes.ts before the OpenAPI validator and gated behind config.enable_test_endpoints (dev/qa only, 404 in prd); Vite base '/interop/' and assetUrl() resolve bundled assets under the mount.",
        repo: "ial2-interop-vetting",
        ticket: "TLAHPPSS-1126",
        pr: "30",
        files: ["src/interopUi.ts", "src/routes.ts", "ui/vite.config.ts", "ui/src/lib/assets.ts", "ui/src/App.tsx"],
      },
      {
        title: "Fix prod→prd typo in individualValidationAwsURL",
        detail: "application-prd.properties changed AccountManager.individualValidationAwsURL from the non-resolving aim-individualvalidation.prod.aetnadigital.net to .prd.aetnadigital.net; the .prod. token (introduced in 9a64d05/US2033796) did not resolve.",
        repo: "manageaccount",
        pr: "778",
        files: ["src/main/resources/application-prd.properties"],
      },
    ],
    impact: [
      "Eliminated redundant OAuth token round-trips (DSV, CICS privapp, EDH privapp) with concurrency-safe reuse",
      "InterOp login/consent/timeout UI now renders in dev/qa instead of a blank screen behind the edge",
      "Micro-frontend safely excluded from prd via enable_test_endpoints gating",
      "Production AWS Individual Validation routing no longer points at a dead hostname",
    ],
  },
  "2026-08-07": {
    narrative: "This week stood up the server-rendered InterOp authorization UI to replace the legacy AccountManagerV3 Java screens, then hardened it against the Snyk SAST findings (XSS, prototype pollution) with charset allowlists and an analyzable HTML sanitizer. In manageaccount, the LaunchDarkly-gated AWS Individual Validation routing was backfilled to main and per-QA-path LD clients were wired so multipath flag evaluations hit their own environments.",
    changes: [
      {
        title: "Server-rendered InterOp UI (login, consent, timeout)",
        detail: "Added src/ui/* (router.ts, html.ts tagged-template escaper, params.ts, templates/*, content bundle from scripts/generate-ui-strings.js, interopAuthService.ts stub), mounted at /interop in app.ts ahead of the OpenAPI validator; uses createRouter() from @aetnadigital/express (Express 4.22.2) with standalone body-parser, ships CSS/JS as TS modules, covers EN/ES and eight brands, and reaches Lighthouse 100 vs the legacy 90.",
        repo: "ial2-interop-vetting",
        ticket: "TLAHPPSS-1126",
        files: ["src/ui/router.ts", "src/ui/html.ts", "src/ui/content/strings.ts", "src/ui/templates/consent.ts", "src/app.ts"],
      },
      {
        title: "Validate InterOp parameter charsets (Snyk HIGH XSS) + prototype-pollution hardening",
        detail: "params.ts adds per-parameter allowlist regexes (BASE64ISH for identityTransaction/state, TOKEN for appName/skin/language/etc, USERNAME for psuid, DISPLAY_TOKEN for biometricText) via malformedParams/invalidParams, checked on query and both POST bodies and refused with 400; generate-ui-strings.js switches to null-prototype maps skipping __proto__/constructor/prototype, and content/index.ts requires an own string property.",
        repo: "ial2-interop-vetting",
        ticket: "TLAHPPSS-1126",
        files: ["src/ui/params.ts", "src/ui/router.ts", "src/ui/content/index.ts", "scripts/generate-ui-strings.js"],
      },
      {
        title: "Escape HTML via escape-html so the sanitizer is analyzable",
        detail: "src/ui/html.ts replaces the hand-rolled five-character ESCAPES map with a delegate to the escape-html package (same mapping Express uses) so static/taint analysis recognizes the sanitizer; verified output-identical across 273,728 inputs.",
        repo: "ial2-interop-vetting",
        files: ["src/ui/html.ts"],
      },
      {
        title: "Unblock brand logo in CSP img-src and close visual gaps",
        detail: "styles.ts/router.ts add the INTEROP_ASSET_BASE_URL origin (normalized through URL) to img-src so the configured logo is no longer refused, and move the h1 into a full-width band owned by layout.ts (each screen passes pageTitle), with input border/checkbox/footer endonym tweaks measured from the live QA page.",
        repo: "ial2-interop-vetting",
        files: ["src/ui/assets/styles.ts", "src/ui/router.ts", "src/ui/templates/layout.ts"],
      },
      {
        title: "Backfill AWS Individual Validation routing to main (LD flag + header override)",
        detail: "MedicareNextGenServiceImpl.getIndividualMemberType branches on LaunchDarklyFlag.AWS_INDIVIDUALVALIDATION: flag ON does a POST to individualValidationAwsURL with nested JSON (loginId/userDoB/vettingInd), OFF keeps the on-prem GET; an x-ld-pg-override header (via LdFlagOverrideContext/LdFlagOverrideFilter, ThreadLocal mirroring QaPathContext) can force the value, and custom Gson deserializers handle AWS returning additionalStatus/individualProxyIdentifier as objects vs on-prem arrays/strings.",
        repo: "manageaccount",
        ticket: "TLAHPPSS-1157",
        pr: "767",
        files: ["src/main/java/com/aetna/aim/manageaccount/member/web/services/rba/MedicareNextGenServiceImpl.java", "src/main/java/com/aetna/aim/manageaccount/common/config/LdFlagOverrideContext.java", "src/main/java/com/aetna/aim/manageaccount/common/config/LdFlagOverrideFilter.java", "src/main/java/com/aetna/aim/manageaccount/registration/domain/APIResponse/ReadIndividualValidationRequest.java"],
      },
      {
        title: "Per-path LaunchDarkly clients for QA multipath",
        detail: "LaunchDarklyConfig registers optional ldClientPath2/ldClientPath3 beans under project keys PROJECT_QAPATH2/QAPATH3, and FeatureFlagService.resolveProjectKey() picks the LD project from QaPathContext (X-API-Path), falling back to 'Aetna Identity Management' so non-QA behavior is unchanged; SSLInit updated to build the extra clients.",
        repo: "manageaccount",
        ticket: "TLAHPPSS-1086",
        pr: "743",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/util/FeatureFlagService.java", "src/main/java/com/aetna/aim/manageaccount/common/util/LaunchDarklyConfig.java", "src/main/java/com/aetna/aim/manageaccount/common/restful/SSLInit.java"],
      },
    ],
    impact: [
      "Replaced the legacy jQuery/Bootstrap AccountManagerV3 InterOp screens with a maintainable, accessible server-rendered UI",
      "Closed Snyk HIGH XSS and MEDIUM prototype-pollution findings with allowlist validation and a recognized sanitizer",
      "Enabled flag- and header-controlled cutover of Individual Validation traffic from on-prem to AWS",
      "QA multipath now evaluates flags against the correct per-path LaunchDarkly environment instead of Path-1 only",
    ],
  },
  "2026-07-31": {
    narrative: "A short, focused week on the token program: one security-correctness fix aligning refresh-token rejection with the OAuth2 spec, and CI/CD platform migrations off CircleCI for two sibling services. The tokenminting change finishes the revoke/rotation work started earlier in July by fixing the HTTP status returned to clients, while clientregistration and individualvalidation both moved to Tunicorn GitHub Actions reusable workflows.",
    changes: [
      {
        title: "Reject revoked/reused refresh token as 400 invalid_grant",
        detail: "RefreshTokenReusedError changed from super(msg, 401) to super('Refresh token has been revoked or already used', 400) and now carries oauth2Error='invalid_grant'; handleRefreshToken in pkceToken.ts and userToken.ts detect the error both directly and unwrapped from the @node-oauth ServerError.inner, then emit it via sendOAuthError, while the dead RefreshTokenReusedError→401 branch was removed from the pkce/mobile outer catches.",
        repo: "tokenminting",
        ticket: "TLAHPPSS-530",
        pr: "32",
        files: ["src/errors/RefreshTokenReusedError.ts", "src/controllers/pkceToken.ts", "src/controllers/userToken.ts", "src/controllers/mobilePkceToken.ts"],
      },
      {
        title: "Migrate clientregistration CI/CD to Tunicorn",
        detail: "Deleted .circleci/config.yml and .github/project-metadata.json in favor of aetnahealth-gha-tunicorn reusable workflows (service-pr-check, service-merge-main, service-rollback); Dockerfile ':test' stage was rebased onto node:22 alpine with embedded postgresql16/su-exec so bin/pr-check.sh spins up its own Postgres (initdb/pg_ctl on 127.0.0.1:5432, creates client_registry db), and schema.prisma binaryTargets now emit both linux-musl and debian query engines so the distroless ':latest' stage still runs.",
        repo: "clientregistration",
        pr: "30",
        files: [".github/workflows/service-pr-check.yml", "Dockerfile", "bin/pr-check.sh", "prisma/schema.prisma", "Dockerfile.pgmigrate"],
      },
      {
        title: "Migrate individualvalidation CI/CD to Tunicorn",
        detail: "Same platform shift: added the three Tunicorn service-* workflows, split the Makefile 'build' into a non-docker 'pre-build' plus 'build', renamed config.yml 'integration-local' to 'integration-local-dev' and added -qa/-prd variants, renamed post-deploy-prod.sh to post-deploy-prd.sh, and deleted .circleci/, bin/monitor-qa.sh and bin/rollback.sh.",
        repo: "individualvalidation",
        pr: "35",
        files: [".github/workflows/service-pr-check.yml", ".github/workflows/service-merge-main.yml", "Makefile", "config.yml", "bin/pre-deploy-prd.sh"],
      },
    ],
    impact: [
      "Refresh-token replay and post-logout reuse now return spec-correct HTTP 400 invalid_grant (RFC 6749 §5.2) consistently across SPA, mobile, and confidential/web-app refresh endpoints.",
      "Two services moved off CircleCI onto standardized Tunicorn GitHub Actions with DEV/QA/PRD deploy and rollback workflows.",
      "clientregistration integration tests run self-contained (Postgres baked into the CI image) with dual Prisma engines preventing runtime engine-mismatch crashes.",
    ],
  },
  "2026-07-24": {
    narrative: "The flagship week for the token-minting service: refresh tokens and PKCE auth codes were upgraded from AES-256-CBC to authenticated AES-256-GCM encryption, iss/aud JWT claim validation was added, and one-time-use rotation was hardened with an atomic Redis blacklist. A third commit completed the service's Tunicorn CI migration. Together these close multiple audit gaps (TLAHPPSS-526/528/529/531) in the OAuth2 revoke/refresh flows.",
    changes: [
      {
        title: "AES-256-GCM token encryption + iss/aud claim validation",
        detail: "Added encryptGcm/decryptGcm to src/helpers/crypto.ts using a 12-byte random IV, 16-byte auth tag, envelope layout [IV|ciphertext|tag] base64url; oauth2Model.generateRefreshToken/validateRefreshTokenClient/getRefreshToken switched from encryptMe/decryptMe (CBC) to GCM and now reject the token unless payload.iss === payload.aud === token_issuer (default https://openid.aetna.com); revokeService.extractAccessTokenJti adds an issuer option to jwt.verify.",
        repo: "tokenminting",
        ticket: "TLAHPPSS-1042",
        pr: "29",
        files: ["src/helpers/crypto.ts", "src/services/oauth2/oauth2Model.ts", "src/services/oauth2/revokeService.ts", "src/helpers/pkce.ts", "src/services/oauth2/authorizePostService.ts"],
      },
      {
        title: "Atomic Redis blacklist on refresh-token rotation",
        detail: "New src/services/oauth2/refreshTokenBlacklist.ts owns the Redis contract with three primitives: blacklistJti (SETEX, logout), claimRefreshJtiOrDetectReuse (atomic SET used:refresh:{jti} <JSON> NX EX 3600) and isRefreshJtiBlocked (EXISTS); getRefreshToken now checks EXISTS revoked:jti:{jti} before proceeding and replaced the prior EXISTS-then-SETEX two-step with the atomic NX write (payload {revokedAt, trigger:'TOKEN_REFRESH', ttl:3600}), all fail-open on Redis outage. extractRefreshTokenJti adds jwt.verify(HS256) with jwt.decode fallback, and blacklistTokens stopped writing the access-token JTI locally (deferred to Kong).",
        repo: "tokenminting",
        ticket: "TLAHPPSS-531",
        pr: "30",
        files: ["src/services/oauth2/refreshTokenBlacklist.ts", "src/services/oauth2/oauth2Model.ts", "src/services/oauth2/revokeService.ts", "src/controllers/revokePublicToken.ts", "src/controllers/revokeConfidentialToken.ts"],
      },
      {
        title: "Revoke endpoints require both tokens",
        detail: "revokePublicToken.ts and revokeConfidentialToken.ts changed from accepting 'at least one' token to requiring both access_token AND refresh_token (per Confluence 5158274427 §3.1.1), returning 400 invalid_request when either is missing.",
        repo: "tokenminting",
        ticket: "TLAHPPSS-526",
        pr: "30",
        files: ["src/controllers/revokePublicToken.ts", "src/controllers/revokeConfidentialToken.ts"],
      },
      {
        title: "Migrate tokenminting CI/CD to Tunicorn",
        detail: "Replaced .circleci/config.yml with the three aetnahealth-gha-tunicorn reusable workflows, added a Makefile pre-build target with prd-named pre/post-deploy scripts, renamed config integration-local sections to -dev/-qa/-prd; the existing Dockerfile already used --mount=type=secret,id=artifactory_token so needed no change.",
        repo: "tokenminting",
        pr: "31",
        files: [".github/workflows/service-pr-check.yml", ".github/workflows/service-merge-main.yml", ".github/workflows/service-rollback.yml", "Makefile", "config.yml"],
      },
    ],
    impact: [
      "Refresh tokens and PKCE auth codes now use authenticated AES-256-GCM, so any tampering fails decryption via the auth tag rather than decrypting silently.",
      "Cross-issuer/audience token confusion is blocked by iss/aud validation on the refresh path and issuer validation on access-token JTI extraction.",
      "Rotation reuse and concurrent-refresh races are closed by a single atomic SET NX EX Redis operation, with fail-open behavior so a Redis blip does not brick token issuance.",
      "Logout now requires and revokes both tokens, eliminating the window where an access token stayed live after a half-session revoke.",
    ],
  },
  "2026-07-10": {
    narrative: "A single targeted change on the cloud-migration program for manageaccount: a per-request header override lets testers force the AWS-vs-on-prem individual-validation routing decision without waiting on LaunchDarkly, following the repo's existing QaPathContext/QaPathFilter idiom.",
    changes: [
      {
        title: "x-ld-pg-override header forces AWS individual-validation flag",
        detail: "Added LD_PG_OVERRIDE_FLAG ('x-ld-pg-override') constant, an LdFlagOverrideContext ThreadLocal<Boolean>, and LdFlagOverrideFilter (OncePerRequestFilter at HIGHEST_PRECEDENCE) that reads the header via Boolean.valueOf and clears the ThreadLocal in finally; MedicareNextGenServiceImpl.getIndividualMemberType consults the override to force useAwsIndividualValidation, and CorsFilter was updated to allow the new request header.",
        repo: "manageaccount",
        ticket: "US2033796",
        pr: "687",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/config/LdFlagOverrideFilter.java", "src/main/java/com/aetna/aim/manageaccount/common/config/LdFlagOverrideContext.java", "src/main/java/com/aetna/aim/manageaccount/common/constants/AccountManagerV3Constants.java", "src/main/java/com/aetna/aim/manageaccount/services/rba/MedicareNextGenServiceImpl.java", "src/main/java/com/aetna/aim/manageaccount/security/CorsFilter.java"],
      },
    ],
    impact: [
      "QA/testers can deterministically exercise both the AWS and on-prem individual-validation paths per request by sending x-ld-pg-override true/false, bypassing LaunchDarkly.",
      "The ThreadLocal is always cleared in finally, preventing override leakage across pooled request threads.",
    ],
  },
  "2026-07-03": {
    narrative: "Work spanned both programs: tokenminting shipped the initial RFC 7009 token-revocation endpoints (public and confidential), while manageaccount landed the core cloud-migration routing that sends individual validation to AWS behind a LaunchDarkly flag plus a session-cookie robustness fix. The revoke endpoints and the AWS routing here are the foundations that later July commits hardened.",
    changes: [
      {
        title: "RFC 7009 token revocation endpoints",
        detail: "New POST /oauth/public/token/revoke (client_id validated against CRS) and POST /oauth/token/revoke (HTTP Basic auth verified via registrationServiceClient.authenticateClient against CRS /internal/clients/authenticate); revokeService.ts extracts JTIs (RS256-verified access token, AES-256-decrypted refresh token) and blacklists both in Redis with a 3600s TTL, returning 200 with empty body regardless of token validity to prevent enumeration. Confidential flow fails closed to invalid_client on auth/CRS error.",
        repo: "tokenminting",
        ticket: "TLAHPPSS-526",
        pr: "28",
        files: ["src/controllers/revokePublicToken.ts", "src/controllers/revokeConfidentialToken.ts", "src/services/oauth2/revokeService.ts", "src/services/clientConfig/registrationServiceClient.ts", "src/routes.ts"],
      },
      {
        title: "Route individual validation to AWS via LD flag",
        detail: "Added LaunchDarklyFlag.AWS_INDIVIDUALVALIDATION and a branch in MedicareNextGenServiceImpl.getIndividualMemberType that POSTs a nested JSON body (loginId/userDoB/vettingInd) to AccountManager.individualValidationAwsURL when the flag is on and falls back to the on-prem GET (userId in URL path) when off; added three request DTOs and custom Gson deserializers to handle AWS returning additionalStatus as an object and individualProxyIdentifier as an object (vs on-prem array/string).",
        repo: "manageaccount",
        ticket: "US2033796",
        pr: "676",
        files: ["src/main/java/com/aetna/aim/manageaccount/member/web/services/rba/MedicareNextGenServiceImpl.java", "src/main/java/com/aetna/aim/manageaccount/registration/domain/APIResponse/IntegratedIndividualValidationRequest.java", "src/main/java/com/aetna/aim/manageaccount/registration/domain/APIResponse/ReadIndividualValidationRequest.java", "src/main/java/com/aetna/aim/manageaccount/common/helper/LaunchDarklyFlag.java", "src/main/resources/application-prd.properties"],
      },
      {
        title: "Handle null/invalid sessionKey cookie in CacheManagerInterceptor",
        detail: "CacheManagerInterceptor now only accepts the sessionKey cookie when StringUtils.isNotBlank and not the literal 'null', so it falls through to the URL-parameter fallback; CacheGridManagerHelper.decryptMe guards against null/too-short/'null' input by throwing AccountManagerException(DECRYPT_PARAMETERS_FAILURE) to avoid NegativeArraySizeException.",
        repo: "manageaccount",
        pr: "672",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/cachemanager/interceptor/CacheManagerInterceptor.java", "src/main/java/com/aetna/aim/manageaccount/common/cachemanager/CacheGridManagerHelper.java"],
      },
    ],
    impact: [
      "Clients can now revoke sessions via standards-compliant endpoints, with anti-enumeration 200-empty responses and Redis JTI blacklisting.",
      "Individual validation can be shifted to the AWS service per-flag with response-shape differences absorbed by custom Gson deserializers, enabling incremental cloud migration.",
      "Stale 'null' sessionKey cookies no longer break session storage in Redis, fixing downstream failures like getSecurityQuestion.",
    ],
  },
  "2026-06-26": {
    narrative: "Hardening and AWS-integration fixes on manageaccount: the cache session-key crypto migration from AES/CBC to authenticated AES/GCM landed as PR #615 (which also deleted dead token-minting code), and several defensive fixes made the Individual Validation AWS path tolerate the response shapes AWS actually returns versus on-prem. A stale-cookie bug that silently broke Redis session storage was also fixed.",
    changes: [
      {
        title: "Migrate cache session-key crypto CBC→GCM (PR merge)",
        detail: "PR #615 replaced padding-oracle-vulnerable AES/CBC/PKCS5Padding with authenticated AES/GCM/NoPadding in CacheGridManagerHelper (12-byte random nonce prepended to ciphertext, 128-bit GCM tag via GCMParameterSpec), resolving GitHub Advanced Security alerts from PR #17, and added AES_GCM_NO_PADDING to AccountManagerV3Constants plus round-trip/tamper/malformed unit tests.",
        repo: "manageaccount",
        ticket: "US2033796",
        pr: "615",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/cachemanager/CacheGridManagerHelper.java", "src/main/java/com/aetna/aim/manageaccount/common/constants/AccountManagerV3Constants.java", "src/test/java/com/aetna/aim/manageaccount/common/cachemanager/CacheGridManagerHelperTest.java"],
      },
      {
        title: "Remove dead TokenController and encryptMe",
        detail: "Per review the unused /token endpoint (not used for AWS) was deleted along with generateSessionKey, generateAuthorizationCookie, encryptMe, setCookieAttributes and addCookieWithSameSite; CacheGridManagerHelper was trimmed to getDecryptedString/decryptMe still used by CacheManagerInterceptor.",
        repo: "manageaccount",
        ticket: "US2033796",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/web/controller/TokenController.java", "src/main/java/com/aetna/aim/manageaccount/common/cachemanager/CacheGridManagerHelper.java"],
      },
      {
        title: "Handle additionalStatus as object or array from AWS",
        detail: "AWS individual validation returns additionalStatus as a single object on success while on-prem returns an array; a custom Gson JsonDeserializer for IntegratedMemberStatus (registered via GsonBuilder.registerTypeAdapter) now branches on isJsonArray() to build a List<IntegratedMemberAdditionalStatus> either way.",
        repo: "manageaccount",
        pr: "649",
        files: ["src/main/java/com/aetna/aim/manageaccount/member/web/services/rba/MedicareNextGenServiceImpl.java"],
      },
      {
        title: "Handle individualProxyIdentifier as object from AWS",
        detail: "AWS returns individualProxyIdentifier as an object {idSource, idValue, idType, resourceId} whereas on-prem returns a plain string; a custom Gson deserializer for ReadIndividualValidationResponse extracts idValue from the object. Also bumped netty to 4.1.135.Final for CVE-2026-44249.",
        repo: "manageaccount",
        pr: "655",
        files: ["src/main/java/com/aetna/aim/manageaccount/member/web/services/rba/MedicareNextGenServiceImpl.java", "pom.xml"],
      },
      {
        title: "DEV manual override for Individual Validation AWS flag",
        detail: "Added property AccountManager.individualvalidation-aws-override to application-dev.properties; when 'true' it bypasses the LaunchDarkly flag and forces the AWS path, allowing DEV/QA testing without LD during freeze.",
        repo: "manageaccount",
        ticket: "US2033796",
        pr: "638",
        files: ["src/main/java/com/aetna/aim/manageaccount/member/web/services/rba/MedicareNextGenServiceImpl.java", "src/main/resources/application-dev.properties"],
      },
      {
        title: "Reject null/invalid sessionKey cookie in interceptor",
        detail: "Browsers can send a sessionKey cookie with literal value \"null\"; CacheManagerInterceptor now only accepts the cookie when StringUtils.isNotBlank and not \"null\", falling through to the request-parameter fallback, and decryptMe guards against null/too-short (< 12-byte nonce)/\"null\" input to avoid NegativeArraySizeException fixing sessions never being stored in Redis (broke getSecurityQuestion).",
        repo: "manageaccount",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/cachemanager/interceptor/CacheManagerInterceptor.java", "src/main/java/com/aetna/aim/manageaccount/common/cachemanager/CacheGridManagerHelper.java"],
      },
      {
        title: "Add missing upsertAccountRiskStatus override",
        detail: "AccountForLifeDaoImpl was missing the upsertAccountRiskStatus delegation declared on its interface, causing a pre-existing DEV compilation failure; the override was added to fix the CI build.",
        repo: "manageaccount",
        files: ["src/main/java/com/aetna/aim/manageaccount/web/dao/AccountForLifeDaoImpl.java"],
      },
    ],
    impact: [
      "Eliminates the padding-oracle risk on cached session keys by moving to authenticated GCM encryption and clears the flagged code-scanning alerts.",
      "Makes the AWS Individual Validation integration robust to real AWS response shapes (object-vs-array additionalStatus, object individualProxyIdentifier) that differ from on-prem.",
      "Restores reliable Redis session storage by rejecting stale \"null\" sessionKey cookies instead of failing decryption and skipping the fallback.",
      "Reduces dead attack surface by deleting the unused /token controller and patches netty CVE-2026-44249.",
    ],
  },
  "2026-06-19": {
    narrative: "Flagship token-minting work delivered full refresh-token rotation under US2192707: each refresh now mints a fresh access + refresh token, enforces a per-chain refresh limit, and shares one x-sid session id from initial issuance through every rotation. Supporting changes lowered the max-refresh default to 10 in client-registration, routed manageaccount Individual Validation to AWS behind an LD flag, and implemented the GCM cache-crypto change.",
    changes: [
      {
        title: "Refresh token rotation (new access + refresh token)",
        detail: "generateRefreshToken now sources maxRefreshCount from ClientConfig (user.max_refresh_count ?? client.maxRefreshCount ?? 10) and uses a 3600s refresh TTL fallback (down from 86400); getRefreshToken enforces expiry via refreshTokenExpiresAt (new Date(payload.exp*1000)) and the PKCE/user-token refresh responses now include id_token (for openid scope) and consented_on for both authorization_code and refresh_token grants.",
        repo: "tokenminting",
        ticket: "US2192707",
        pr: "24",
        files: ["src/services/oauth2/oauth2Model.ts", "src/controllers/pkceToken.ts", "src/controllers/userToken.ts", "src/entities/clientConfig.ts", "src/services/clientConfig/registrationServiceClient.ts"],
      },
      {
        title: "Fix x-sid continuity across access + refresh tokens",
        detail: "getAuthorizationCode previously never set user.session_id, so generateAccessToken and generateRefreshToken each fell back to their own randomUUID() and only converged after the first rotation; the fix seeds a single string session_id on the user returned by getAuthorizationCode so all tokens in a session stamp the same x-sid from initial issuance.",
        repo: "tokenminting",
        ticket: "US2192707",
        pr: "26",
        files: ["src/services/oauth2/userTokenModel.ts", "test/unit/services/oauth2/userTokenModel.test.ts"],
      },
      {
        title: "Bump protobufjs/@protobufjs/utf8/fast-uri for Snyk high CVEs",
        detail: "npm overrides raised protobufjs 7.5.5→7.5.6 (CVE-2026-44295/44293/44291/44289), @protobufjs/utf8 1.1.0→1.1.1 (CVE-2026-44293), and fast-uri 3.1.0→3.1.2 (CVE-2026-6321/6322); all deep transitive deps via newrelic/@grpc/@opentelemetry/express-openapi-validator→ajv.",
        repo: "tokenminting",
        ticket: "US2192707",
        pr: "25",
        files: ["package.json", "package-lock.json"],
      },
      {
        title: "Lower max_refresh_count default 12→10",
        detail: "Aligns with AIM design decision D2 (max 10 refreshes per token chain): updates prisma schema.prisma default, the clientRegistrationService fallback, seed.ts, OpenAPI examples, and adds a release-1.1 Liquibase changeset altering the column default from 12 to 10.",
        repo: "clientregistration",
        ticket: "US2192707",
        pr: "29",
        files: ["prisma/schema.prisma", "prisma/seed.ts", "src/services/clientRegistrationService.ts", "changelogs/db/client_registrations_max_refresh_default.yaml", "openapi/openapi.yaml"],
      },
      {
        title: "Route Individual Validation to AWS via LD flag",
        detail: "Added AWS_INDIVIDUALVALIDATION flag (aim-manageaccount-individualvalidation-aws) to LaunchDarklyFlag enum; when ON, MedicareNextGenServiceImpl builds ReadIndividualValidationRequest/IndividualValidationRequest/IntegratedIndividualValidationRequest DTOs and POSTs JSON to AccountManager.individualValidationAwsURL, otherwise keeps the existing on-prem GET behavior.",
        repo: "manageaccount",
        ticket: "US2033796",
        pr: "630",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/helper/LaunchDarklyFlag.java", "src/main/java/com/aetna/aim/manageaccount/member/web/services/rba/MedicareNextGenServiceImpl.java", "src/main/java/com/aetna/aim/manageaccount/registration/domain/APIResponse/ReadIndividualValidationRequest.java", "src/main/resources/application-dev.properties"],
      },
      {
        title: "Implement AES/GCM cache session-key crypto",
        detail: "Initial commit replacing AES/CBC/PKCS5Padding with AES/GCM/NoPadding in CacheGridManagerHelper: decryptMe splits a 12-byte nonce from the Base64 payload into a GCMParameterSpec(128, nonce) and encrypt generates a SecureRandom nonce; removed the old IvParameterSpec/PropertyReader encryptionString IV path.",
        repo: "manageaccount",
        ticket: "US2033796",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/cachemanager/CacheGridManagerHelper.java", "src/main/java/com/aetna/aim/manageaccount/common/constants/AccountManagerV3Constants.java"],
      },
    ],
    impact: [
      "Delivers spec-compliant refresh-token rotation: fresh token pairs, enforced expiry, and a single shared x-sid reflecting true session continuity.",
      "Caps token-chain lifetime consistently at 10 refreshes across the service and its client-registration source of truth.",
      "Enables a controlled, flag-gated cutover of Individual Validation to AWS without disturbing the on-prem path.",
      "Clears past-SLA Snyk high CVEs in token-minting's transitive dependency tree.",
    ],
  },
  "2026-06-12": {
    narrative: "Two parallel fixes addressed the same root cause across services: 15-minute AWS IAM auth tokens expiring on long-lived connections. Token-minting now proactively rebuilds its Redis client with a fresh IAM token, and client-registration supplies a dynamic per-connection IAM password to its Postgres pool.",
    changes: [
      {
        title: "Proactive Redis IAM token refresh every 12 min",
        detail: "redisClient.ts adds a setInterval (TOKEN_REFRESH_INTERVAL_MS = 12*60*1000) that calls reconnectWithFreshToken() to disconnect and rebuild the ioredis client with a new SigV4 token before the 15-min ElastiCache expiry, plus an error-listener fallback that reconnects on WRONGPASS/denied errors; only active when redis_iam_user is set and REDIS_URL is unset. Also bumped @node-oauth/oauth2-server to 5.3.0 for CVE-2026-41213.",
        repo: "tokenminting",
        ticket: "US2192695",
        pr: "23",
        files: ["src/services/cache/redisClient.ts", "package.json"],
      },
      {
        title: "Dynamic IAM password for pg Pool",
        detail: "The pg Pool was created once with a static IAM token at startup, so connections failed with 'User was denied access on the database' after 15 min; prisma.ts now passes password: () => signer.getAuthToken() (pg's native async password function) so a fresh RDS IAM token is generated per new connection.",
        repo: "clientregistration",
        pr: "28",
        files: ["src/database/prisma.ts"],
      },
    ],
    impact: [
      "Stops silent 'Connection is closed'/WRONGPASS failures that were breaking Redis one-time-use checks and SETEX writes in token-minting.",
      "Keeps the client-registration Postgres pool authenticated indefinitely under RDS IAM instead of dying 15 minutes after startup.",
      "Both fixes rely only on refreshing short-lived tokens ahead of expiry, avoiding restarts.",
      "Patches oauth2-server CVE-2026-41213 in the same change.",
    ],
  },
  "2026-06-05": {
    narrative: "Foundational ElastiCache/Redis and RDS IAM plumbing for the token program: token-minting gained an ioredis singleton with SigV4-presigned ElastiCache IAM auth and a refresh-count limit, while client-registration switched to the Prisma pg driver adapter for RDS IAM auth. Several past-SLA Snyk vulnerabilities were cleared and a migration CI issue was fixed.",
    changes: [
      {
        title: "Refresh count limit + Redis ElastiCache integration",
        detail: "getRefreshToken validates x-refresh_count < x-max_refresh_count and throws a new RefreshTokenExhaustedError (401) wired into pkceToken and mobilePkceToken controllers; added a reusable ioredis singleton (redisClient.ts init/get/close/ping) connecting via REDIS_URL or config redis_host with TLS, and generateElastiCacheAuthToken() that SigV4-presigns a connect request as the ioredis password (~15-min validity). Redis init/close is non-fatal at startup.",
        repo: "tokenminting",
        ticket: "US2192694",
        pr: "20",
        files: ["src/services/cache/redisClient.ts", "src/services/oauth2/oauth2Model.ts", "src/errors/RefreshTokenExhaustedError.ts", "src/controllers/pkceToken.ts", "src/controllers/mobilePkceToken.ts"],
      },
      {
        title: "Fix ElastiCache IAM auth to presign with cache name",
        detail: "ElastiCache Serverless IAM auth requires the serverless cache name (e.g. qa-aim-token-cache) as the SigV4 hostname, not the full DNS endpoint (using the endpoint caused WRONGPASS in QA per CloudWatch); added redis_cache_name config and generateElastiCacheAuthToken now takes cacheName instead of host.",
        repo: "tokenminting",
        pr: "21",
        files: ["src/services/cache/redisClient.ts", "src/entities/config.ts", "config.yml"],
      },
      {
        title: "Use Prisma pg driver adapter for RDS IAM auth",
        detail: "Prisma 6.19's Rust query engine cannot authenticate to RDS Aurora via IAM tokens, so prisma.ts switched to @prisma/adapter-pg (PrismaPg over a node-postgres Pool), bypassing the engine's URL/auth handling; also added overrides for protobufjs 7.5.6, @protobufjs/utf8 1.1.1, fast-uri 3.1.2, fast-xml-parser 5.7.0.",
        repo: "clientregistration",
        pr: "22",
        files: ["src/database/prisma.ts", "package.json"],
      },
      {
        title: "Bump axios override to 1.16.1",
        detail: "Resolves 5 past-SLA vulns in axios 1.15.0 (CVE-2026-42033/42035/42039/42044/42264) pulled in transitively via @aetnadigital/axios and @aetnadigital/opensearch.",
        repo: "clientregistration",
        pr: "23",
        files: ["package.json", "package-lock.json"],
      },
      {
        title: "Add UUID primary key to databasechangelog + fix migration CI",
        detail: "migrate-db.sh adds an idempotent psql step (after Liquibase) that adds a uuid column defaulting to gen_random_uuid() and sets it as the databasechangelog PK, skipping if already applied; Dockerfile.pgmigrate pulls the Java image from the Artifactory mirror since Docker Hub is unreachable from GHA runners.",
        repo: "clientregistration",
        ticket: "US2212009",
        pr: "27",
        files: ["bin/migrate-db.sh", "Dockerfile.pgmigrate"],
      },
    ],
    impact: [
      "Stands up the Redis/ElastiCache data path for token-minting with working IAM auth, unblocking refresh-count enforcement and one-time-use storage.",
      "Fixes RDS Aurora IAM connectivity for client-registration by routing around the broken Prisma engine auth.",
      "Clears multiple past-SLA critical/high Snyk vulnerabilities (axios, protobufjs, fast-uri, fast-xml-parser).",
      "Makes DB migrations pass CI reliably via an idempotent UUID-PK step and an Artifactory-sourced base image.",
    ],
  },
  "2026-05-22": {
    narrative: "A single focused fix in the client-registration service corrected how the IAM auth token is embedded into the Prisma Postgres connection string. The prior manual encodeURIComponent produced a URL that Prisma's parser misread, causing connections to the wrong database.",
    changes: [
      {
        title: "Encode IAM DB token via Node URL class instead of encodeURIComponent",
        detail: "In buildDatabaseUrl(), replaced the hand-built `postgresql://user:encodeURIComponent(token)@host/db` string with a `new URL(...)` object setting url.username, url.password (the raw IAM Signer.getAuthToken() token) and searchParams `sslmode=require`; the manual encoding had corrupted the URL so Prisma connected to 'client_registry_rw_iam' (the username) instead of 'client_registry'.",
        repo: "clientregistration",
        files: ["src/database/prisma.ts"],
      },
    ],
    impact: [
      "Fixes connections landing on the wrong Postgres database due to a mis-parsed IAM token.",
      "Uses Node's URL class so IAM tokens with special characters are encoded without breaking URL structure.",
      "Preserves sslmode=require on the connection.",
    ],
  },
  "2026-05-08": {
    narrative: "The token-minting service gained refresh-token support and client-binding validation for the PKCE and mobile-PKCE endpoints, backed by heavy integration and unit test additions. In parallel, the member UI branding map was extended to cover new AWS hostnames so JV error pages brand correctly.",
    changes: [
      {
        title: "Client-ID validation against refresh-token azp claim (ClientIdMismatchError)",
        detail: "Added validateRefreshTokenClient() in oauth2Model that decrypts the encrypted refresh token, jwt.decode()s it, and compares the azp claim to the request client_id, throwing the new ClientIdMismatchError (401 invalid_client) on mismatch; wired into handleRefreshToken (pkceToken), mobilePkceToken, and the userToken controller for refresh_token grants.",
        repo: "tokenminting",
        ticket: "US2192636",
        pr: "18",
        files: ["src/services/oauth2/oauth2Model.ts", "src/errors/ClientIdMismatchError.ts", "src/controllers/pkceToken.ts", "src/controllers/mobilePkceToken.ts", "src/controllers/userToken.ts"],
      },
      {
        title: "Decryption cache to avoid double-decrypting the refresh token",
        detail: "validateRefreshTokenClient stores { encrypted, decryptedJwt } in a module-level cachedDecryptedRefreshToken; getRefreshToken reuses it when the encrypted string matches (then clears it), and the cache is cleared on client-ID mismatch. Backed by consolidated oauth2Model tests plus new integration tests for SPA and mobile PKCE mismatch.",
        repo: "tokenminting",
        ticket: "US2192636",
        pr: "18",
        files: ["src/services/oauth2/oauth2Model.ts", "src/services/oauth2/userTokenModel.ts", "test/integration/pkceToken.test.ts", "test/integration/mobilePkceToken.test.ts", "test/unit/services/oauth2Model.test.ts"],
      },
      {
        title: "refresh_token grant support on PKCE and mobile PKCE token endpoints",
        detail: "Refactored both controllers to branch on grant_type: refresh_token now delegates to a shared exported handleRefreshToken(req,res,server) while authorization_code moves into handleAuthorizationCode; sendOAuthError/mapOAuth2ErrorCode were exported from pkceToken and reused by mobilePkceToken. Invalid encrypted tokens surface as 401 InvalidRefreshTokenError via the existing getRefreshToken pipeline.",
        repo: "tokenminting",
        ticket: "US2193010",
        pr: "17",
        files: ["src/controllers/pkceToken.ts", "src/controllers/mobilePkceToken.ts", "openapi/openapi.yaml", "test/unit/controllers/pkceToken.test.ts", "test/integration/mobilePkceToken.test.ts"],
      },
      {
        title: "Add AWS hostnames to member UI branding map",
        detail: "Added ten qa-health.* and health.* *.myplanportal.com hostnames (innovationhealth, banner, allinahealth, texashealth, sutterhealth) to brandFromHostName so JV pages no longer default to Aetna-only branding on the InboundSSOError screen.",
        repo: "memberui",
        ticket: "DE378749",
        files: ["src/data/Branding.tsx"],
      },
    ],
    impact: [
      "Refresh tokens are now bound to their issuing client, rejecting cross-client reuse with 401 invalid_client.",
      "The PKCE and mobile PKCE endpoints support full refresh_token exchange, not just authorization_code.",
      "Decryption caching avoids a redundant AES decrypt per refresh call.",
      "JV-branded AWS QA and prod hostnames render correct branding on error pages.",
    ],
  },
  "2026-05-01": {
    narrative: "Flagship PKCE delivery for user access tokens (RFC 7636): the token-minting service added S256 challenge validation, AES-256-CBC auth-code wrapping, and the POST /oauth/pkce/token and POST /oauth/mobile/pkce/token endpoints, all with extensive test coverage. The mobile endpoint diverges by skipping cookie binding, and the member UI switched to contains-based environment path matching.",
    changes: [
      {
        title: "PKCE helpers: S256 verifier check and AES-256-CBC auth-code wrap/unwrap",
        detail: "New helpers/pkce.ts implements isValidChallengeMethod (S256-only), verifyCodeChallenge using SHA-256 base64url and constant-time timingSafeEqual with a length guard, and encryptAuthCode/decryptAuthCode which AES-256-CBC wrap `rawCode|challenge|method` with a fresh random IV prepended and base64url-encoded, keyed by pkce_auth_code_encryption_key.",
        repo: "tokenminting",
        pr: "14",
        files: ["src/helpers/pkce.ts", "src/errors/InvalidPkceCodeError.ts", "test/unit/helpers/pkce.test.ts"],
      },
      {
        title: "authorize endpoint PKCE validation and PKCE-active code wrapping",
        detail: "GET /oauth/authorize now rejects requests where only one of code_challenge/code_challenge_method is present (400) and any method other than S256; processAuthorizePost wraps the raw auth code via encryptAuthCode when the identity transaction carries a challenge pair, while the authCodeStore stays keyed by the raw code.",
        repo: "tokenminting",
        pr: "14",
        files: ["src/controllers/authorize.ts", "src/services/oauth2/authorizePostService.ts", "test/integration/pkceToken.test.ts", "test/unit/services/oauth2/authorizePostServicePkce.test.ts"],
      },
      {
        title: "POST /oauth/pkce/token controller plus encrypted-JWT refresh and OIDC id_token",
        detail: "New pkceToken controller decrypts the code, verifies the verifier, then delegates to OAuth2Server; generateRefreshToken was fixed to emit an AES-encrypted signed JWT (jti/sub/azp/scope/exp/x-refresh_count) matching getRefreshToken, and generateIdToken emits an OIDC id_token (typ 'JWT') on openid scope. Also bumped axios/fast-xml-parser/protobufjs for CVEs and removed a hardcoded signing-key fallback.",
        repo: "tokenminting",
        pr: "14",
        files: ["src/controllers/pkceToken.ts", "src/routes.ts", "openapi/openapi.yaml", "test/integration/pkceToken.test.ts"],
      },
      {
        title: "Mobile PKCE endpoint with skipCookieBinding",
        detail: "Added POST /oauth/mobile/pkce/token backed by a dedicated mobileUserTokenService whose getAuthorizationCode sets user.skipCookieBinding=true; userClaimsMapper then skips generateAuthMetadata so x-authmetadata is omitted from the JWT and no Set-Cookie is emitted. Also fixed mapOAuth2ErrorCode to key on err.constructor.name rather than err.name.",
        repo: "tokenminting",
        ticket: "US2204223",
        pr: "16",
        files: ["src/controllers/mobilePkceToken.ts", "src/services/oauth2/mobileUserTokenService.ts", "src/services/directoryService/userClaimsMapper.ts", "src/entities/userToken.ts", "src/routes.ts"],
      },
      {
        title: "Contains-based env matching for API path resolution",
        detail: "Replaced the exact-key ENVIRONMENT_PATH_MAP with an ordered ENVIRONMENT_PATH_PATTERNS list (longest/most-specific first, e.g. qapath3 before qa) and getAPIPath now uses lowerEnv.includes(pattern) so composite env names still resolve to qapath1/2/3/prod.",
        repo: "memberui",
        files: ["src/utils/TransactionIdConfig.tsx"],
      },
    ],
    impact: [
      "Delivers end-to-end RFC 7636 PKCE for SPA and mobile user access tokens.",
      "Refresh tokens are now real encrypted signed JWTs, making refresh exchange work in a live flow.",
      "Mobile tokens intentionally exclude cookie-binding metadata and Set-Cookie headers.",
      "Very large test footprint added across unit and integration suites (hundreds of lines per endpoint).",
    ],
  },
  "2026-04-24": {
    narrative: "Two small manageaccount changes churned the InboundSSO legacy-unmapped redirect logic: a revert removed the partner-name-based JV domain selection, then a follow-up refactor re-confirmed resolving the domain purely from the request.",
    changes: [
      {
        title: "Drop partner-name check in legacy-unmapped domain resolution",
        detail: "In InboundSSOController the domainSource for the legacy-unmapped-registered redirect no longer prefers claims partnerName over the request domain; it now always calls accountManagerHelper.resolveClientDomain(request), keeping partnerName only for logging.",
        repo: "manageaccount",
        pr: "371",
        files: ["src/main/java/com/aetna/aim/manageaccount/inboundsso/controller/InboundSSOController.java"],
      },
      {
        title: "Revert to request-based domain resolution logic",
        detail: "Earlier the same week, reverted the `StringUtils.isNotBlank(partnerName) ? partnerName : resolveClientDomain(request)` branch back to resolving domainSource from resolveClientDomain(request) in the legacy-unmapped path.",
        repo: "manageaccount",
        pr: "369",
        files: ["src/main/java/com/aetna/aim/manageaccount/inboundsso/controller/InboundSSOController.java"],
      },
    ],
    impact: [
      "Legacy-unmapped IBSSO redirects derive the JV domain from the request rather than the claims partner name.",
      "Net effect of the two commits is a simplification of the domain-source selection.",
      "partnerName is retained in error-level log lines for traceability.",
    ],
  },
  "2026-04-17": {
    narrative: "Refresh-token decryption arrived in the token-minting OAuth2 token endpoint, while manageaccount and memberui added cross-domain redirect plumbing to route members back to the correct JV domain after PKCE token exchange in QA/dev.",
    changes: [
      {
        title: "AES-256 refresh-token decryption on POST token endpoint",
        detail: "getRefreshToken now decrypts the incoming token with decryptMe (refresh_token_encryption_key), jwt.decode()s it, and builds a RefreshToken from azp/sub/scope claims; the new InvalidRefreshTokenError returns 401 'Invalid encrypted token format'. The token controller handles both client_credentials and refresh_token grants, normalizes content-type to form-urlencoded, and unwraps ServerError.inner; getClient only validates client_secret when provided.",
        repo: "tokenminting",
        pr: "11",
        files: ["src/services/oauth2/oauth2Model.ts", "src/controllers/token.ts", "src/errors/InvalidRefreshTokenError.ts", "src/services/oauth2/tokenService.ts", "test/unit/services/oauth2/oauth2Model.test.ts"],
      },
      {
        title: "Append qaredir for JV domains after PKCE token exchange",
        detail: "AccountManagerHelper computes domainLoginUrl via getredirectURLforDomain(resolveClientDomain(request)); when it contains 'myplanportal', it strips a trailing /login and appends `&qaredir=<URL-encoded JV base URL>` to the IDxfer redirect so the member portal returns to the JV domain rather than aetna.com after PKCE exchange.",
        repo: "manageaccount",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/helper/AccountManagerHelper.java"],
      },
      {
        title: "overrideenv redirect passthrough in InboundSSO (QA/dev)",
        detail: "Added appendOverrideEnv(url) which, only when determineEnv(hostname) starts with 'qa'/'dev', reads localStorage 'overrideenv' and appends it as a URL param; applied to both the strategic-registered and legacy-unmapped redirectURL navigations.",
        repo: "memberui",
        files: ["src/components/InboundSSO/InboundSSO.tsx"],
      },
    ],
    impact: [
      "Encrypted refresh tokens can now be exchanged at the OAuth2 token endpoint with consistent 401 handling on bad tokens.",
      "Members on JV (myplanportal) domains are redirected back to their JV domain after PKCE exchange instead of aetna.com.",
      "QA/dev environments can force a specific portal path via an overrideenv local-storage flag.",
    ],
  },
  "2026-04-10": {
    narrative: "Two manageaccount commits reworked JV domain resolution for InboundSSO redirects: one broadened JV matching to accept partner names from claims with many alias spellings, the other refactored to request.getServerName()-based resolution and removed the now-obsolete login_hint cookie-relay endpoint.",
    changes: [
      {
        title: "Partner-name-aware, alias-tolerant JV domain matching",
        detail: "getLoginredirectURLforIBSSO was generalized to accept a domain OR partner name: it blank-checks to aetnadomain and does case-insensitive contains matching across many aliases (e.g. innovationhealth/innovation_health/innovation health, banneraetna/banner_aetna/bannerhealth, texas/sutter/allina variants). InboundSSOController now prefers claims partnerName over resolveClientDomain(request) for the legacy-unmapped redirect.",
        repo: "manageaccount",
        pr: "318",
        files: ["src/main/java/com/aetna/aim/manageaccount/inboundsso/controller/InboundSSOController.java"],
      },
      {
        title: "Request-based domain resolution refactor; remove login_hint relay endpoint",
        detail: "Refactored to use request.getServerName()/resolveClientDomain for redirect generation and deleted the GET /v/member/ibssoLoginHintRelay endpoint plus its isAllowedRedirectTarget helper (which had relayed the .aetna.com login_hint cookie cross-domain to .myplanportal.com), a net removal of ~53 lines from InboundSSOController.",
        repo: "manageaccount",
        pr: "294",
        files: ["src/main/java/com/aetna/aim/manageaccount/inboundsso/controller/InboundSSOController.java", "src/main/java/com/aetna/aim/manageaccount/common/helper/AccountManagerHelper.java"],
      },
    ],
    impact: [
      "JV identification works from either request host or claims partner name across many naming conventions.",
      "Redirect domain resolution is standardized on request-derived server name for AWS backend compatibility.",
      "The cross-domain login_hint cookie-relay endpoint was retired.",
    ],
  },
  "2026-04-03": {
    narrative: "The JV (myplanportal.com) inbound-SSO flow was simplified to its final shape: the cross-domain bounce relay was torn out on both frontend and backend, and login_hint delivery now relies solely on the browser sending .aetna.com cookies via withCredentials against the CORS-credentialed APIC gateway. memberui gained dedicated APIC JV URL/token configuration and conditional withCredentials, while manageaccount churned its domain-resolution helper (removed then re-added resolveClientDomain) for AWS centralized-backend compatibility.",
    changes: [
      {
        title: "Remove bounce-relay logic from InboundSSO, rely on withCredentials",
        detail: "Deleted the relayLoginHintToJV function, the jv_target useEffect branch, and the sessionStorage 'ibsso_bounced' redirect-to-aetna hop from callIBSSOgetLoginHint; the getIBSSOCookie XHR now always uses withCredentials:true so the browser attaches .aetna.com login_hint cookies directly.",
        repo: "memberui",
        files: ["src/components/InboundSSO/InboundSSO.tsx", "src/utils/SecurityToken.tsx"],
      },
      {
        title: "Harden InboundSSO error/redirect handling",
        detail: "Wrapped generateSecurityTokenV3Async in try/catch (SSOError on throw), added an explicit IBSSO_FAIL branch, guarded data.redirectURL with null checks before indexOf('login_hint'), and added SSOError fallbacks when no redirectURL is present or token status != 200.",
        repo: "memberui",
        files: ["src/components/InboundSSO/InboundSSO.tsx"],
      },
      {
        title: "Introduce APIC_JV_URLS for JV domain detection",
        detail: "Added APIC_JV_URLS (qaapi03/api03.myplanportal.com) plus APIC_CONFIG.authServerJVUrls, and updated getAPICTokenUrl and getAWSUrl to branch on hostname.includes('myplanportal') so JV traffic targets the myplanportal APIC hosts.",
        repo: "memberui",
        files: ["src/config/RestApiEndpoints.tsx", "src/config/Environments.tsx"],
      },
      {
        title: "Conditional withCredentials in SecurityToken by JV domain",
        detail: "In generateSecurityTokenV3 and generateSecurityTokenV3Async, set withCredentials: !isJV (isJV = hostName.includes('myplanportal')) on the x-api-key token request so cross-site JV token calls omit credentials.",
        repo: "memberui",
        files: ["src/utils/SecurityToken.tsx"],
      },
      {
        title: "Recognize myplanportal APIC domains for API keys",
        detail: "Extended isAPICBackendCall and getAPICApiKeyFromUrl to treat qaapi03.myplanportal.com / api03.myplanportal.com like their aetna.com counterparts, returning the same QA and Production backend API keys.",
        repo: "memberui",
        files: ["src/utils/TransactionIdConfig.tsx"],
      },
      {
        title: "Rework domain resolution in AccountManagerHelper",
        detail: "dc255f9 removed the ibssoLoginHintRelay GET endpoint and resolveClientDomain, reverting redirect/cookie generation to request.getServerName(); 6145829 then re-added resolveClientDomain (Origin header → Referer → getServerName fallback) and wired it into InboundSSOController and RegistrationController redirect URLs for AWS centralized-backend compatibility.",
        repo: "manageaccount",
        files: ["src/main/java/com/aetna/aim/manageaccount/common/helper/AccountManagerHelper.java", "src/main/java/com/aetna/aim/manageaccount/inboundsso/controller/InboundSSOController.java", "src/main/java/com/aetna/aim/manageaccount/member/web/controller/RegistrationController.java"],
      },
    ],
    impact: [
      "Cross-domain login_hint delivery for JV portals no longer requires an extra full-page redirect through health.aetna.com, cutting a round-trip from the SSO path.",
      "InboundSSO now fails closed to the SSOError screen on token exceptions, IBSSO_FAIL, and missing redirect URLs instead of throwing or navigating to undefined.",
      "JV domains route token and backend calls to dedicated myplanportal APIC hosts with correct API keys and credential behavior.",
      "manageaccount redirect/cookie domains resolve from Origin/Referer, keeping JV domains correct even when the AWS backend server name is centralized.",
    ],
  },
  "2026-03-27": {
    narrative: "Work on DE375544 (Embarkers) iterated on how the JV InboundSSO flow obtains login_hint across the .aetna.com / .myplanportal.com boundary. The team added a backend ibssoLoginHintRelay endpoint plus a frontend bounce relay, then within the week pivoted toward the withCredentials + query-param fallback approach, oscillating between the SameSite-Lax top-level-redirect relay and the CORS-credentialed XHR strategy.",
    changes: [
      {
        title: "Add ibssoLoginHintRelay backend endpoint and resolveClientDomain",
        detail: "83ef52a added a GET /v/member/ibssoLoginHintRelay endpoint that reads the login_hint cookie on .aetna.com and 302-redirects back to a validated aetna.com/myplanportal.com target with login_hint appended, plus resolveClientDomain and isAllowedRedirectTarget helpers.",
        repo: "manageaccount",
        ticket: "DE375544",
        pr: "272",
        files: ["src/main/java/com/aetna/aim/manageaccount/inboundsso/controller/InboundSSOController.java", "src/main/java/com/aetna/aim/manageaccount/common/helper/AccountManagerHelper.java"],
      },
      {
        title: "Add relayLoginHintToJV and JV bounce logic in InboundSSO",
        detail: "9b86ab9 introduced relayLoginHintToJV (open-redirect-validated) and a jv_target branch, replaced the V2/V3 token fork with generateSecurityTokenV3Async, and bounced JV visitors lacking login_hint through qa-health/health.aetna.com using a sessionStorage 'ibsso_bounced' guard.",
        repo: "memberui",
        ticket: "DE375544",
        files: ["src/components/InboundSSO/InboundSSO.tsx", "src/utils/SecurityToken.tsx"],
      },
      {
        title: "Pivot JV flow to withCredentials, then back to SameSite relay",
        detail: "a326c71 removed the bounce relay, set getIBSSOCookie XHR to withCredentials:true relying on APIC Access-Control-Allow-Credentials, and added an IBSSO_FAIL error branch; fefece9 then reinstated the SameSite=Lax top-level bounce-through-aetna logic when login_hint is absent from URL params.",
        repo: "memberui",
        ticket: "DE375544",
        files: ["src/components/InboundSSO/InboundSSO.tsx"],
      },
    ],
    impact: [
      "Established the core mechanism for propagating login_hint from .aetna.com to JV .myplanportal.com portals, the central problem of DE375544.",
      "Multiple same-week reversals (relay vs. withCredentials) show the cross-domain cookie approach was still being validated in QA.",
      "Backend relay endpoint added redirect-target allowlisting to prevent open-redirect abuse.",
      "IBSSO failure and missing-redirect cases began surfacing as explicit SSOError screens.",
    ],
  },
  "2026-03-20": {
    narrative: "Two threads advanced: the client-registration service got a PUT update endpoint, and the JV InboundSSO login_hint mechanism was iterated across memberui and manageaccount. The frontend cycled through V2/same-domain-proxy token strategies before settling on passing login_hint as a query parameter, and manageaccount added a server-side fallback to read that query param into the form bean.",
    changes: [
      {
        title: "Add PUT /internal/clients/:clientId update endpoint",
        detail: "Added updateClient controller, ClientUpdateRequest DTO, service updateClient (maps optional snake_case fields to camelCase updateData, sets revokedAt/revokedBy when status='revoked', and replaces scopes/grant_types via delete-then-createMany), and repository update() with scopes/grantTypes include.",
        repo: "clientregistration",
        pr: "9",
        files: ["src/controllers/clientRegistration.ts", "src/services/clientRegistrationService.ts", "src/dto/clientRegistration.ts", "src/repositories/clientRegistrationRepository.ts", "src/routes.ts"],
      },
      {
        title: "Cross-domain login_hint query-param fallback in InboundSSOController",
        detail: "Added a JV fallback: when no login_hint cookie was found but formBean.getLogin_hint() is non-blank (StringUtils.isNotBlank), it treats the query-param value as the login_hint, since .myplanportal.com cannot send the cookie to .aetna.com.",
        repo: "manageaccount",
        pr: "269",
        files: ["src/main/java/com/aetna/aim/manageaccount/inboundsso/controller/InboundSSOController.java"],
      },
      {
        title: "Iterate JV token generation and login_hint cookie handling",
        detail: "c32ee85 then 92c7fd0 routed JV token generation through same-domain proxy V2/generateSecurityTokenAsync with a sessionKey query param to avoid APIC/JV session mismatch; 5535988 removed that legacy fork, reverting to generateSecurityTokenV3Async and passing login_hint (from js-cookie) as a getIBSSOCookie query parameter. 92c7fd0 also expanded ENVIRONMENT_PATH_MAP with qapath1/2/3 keys.",
        repo: "memberui",
        ticket: "US2186123, DE375544",
        files: ["src/components/InboundSSO/InboundSSO.tsx", "src/utils/TransactionIdConfig.tsx"],
      },
    ],
    impact: [
      "Client registrations can now be updated in place, including scope/grant-type replacement and revocation bookkeeping.",
      "Backend now accepts login_hint via query param, enabling the JV cross-domain flow end-to-end with the frontend.",
      "Frontend token-generation strategy for JV was still unsettled, swinging between same-domain-proxy and cross-site APIC approaches within the week.",
      "Environment-to-path mapping expanded to accept qapath* values directly from localStorage.",
    ],
  },
  "2026-03-13": {
    narrative: "The token-minting service gained a local OAuth2 testing harness and switched its identityTransaction to real AES-256-CBC encryption mirroring manageaccount's encryptMe. In parallel, memberui added an environment-driven API-path header, renaming it from x-qa-path to the final X-API-Path.",
    changes: [
      {
        title: "Add dummy login app and AES-encrypted identityTransaction",
        detail: "Added a crypto.ts helper with encryptMe/decryptMe (aes-256-cbc, base64 IV prepended to plaintext, matching manageaccount's Java impl) and changed authorizeService.buildIdentityTransaction to AES-encrypt the authorization-context JSON instead of emitting a plain base64 payload; also renamed access_token_ttl/refresh_token_ttl to *_ttl_seconds and dropped authorization_code_ttl in ClientRegistrationResponse.",
        repo: "tokenminting",
        pr: "8",
        files: ["src/helpers/crypto.ts", "src/services/oauth2/authorizeService.ts", "src/entities/authorize.ts", "src/clients/clientConfig/registrationServiceClient.ts"],
      },
      {
        title: "Add environment-based API-path header via axios interceptor",
        detail: "42dde94 added ENVIRONMENT_PATH_MAP and getXQAPath (reads localStorage 'env', maps qa1/qa2/qa3/dev/prod to qapath1/2/3/prod) and set an x-qa-path request header; 1cea794 renamed the header to X-API-path; 58fc523 renamed getXQAPath to getAPIPath and finalized the header as X-API-Path.",
        repo: "memberui",
        ticket: "US2186123",
        files: ["src/utils/TransactionIdConfig.tsx"],
      },
    ],
    impact: [
      "Developers can exercise the OAuth2 Authorization Code flow locally against a simulated AIM login page.",
      "identityTransaction is now cryptographically protected and interoperable with manageaccount's encrypt/decrypt, replacing the plaintext base64 stub.",
      "Requests carry an environment-derived X-API-Path header, enabling backend routing to specific QA paths.",
      "Token TTL field naming was standardized to seconds across token-minting entities and clients.",
    ],
  },
  "2026-03-06": {
    narrative: "The client-registration service matured from a SQLite prototype into a Prisma-backed service aligned to the Confluence spec. It gained a /authenticate endpoint with secret verification and status checks, standardized its schema/field names, added a POST create endpoint, and improved local-dev bootstrapping.",
    changes: [
      {
        title: "Align schema and CREATE endpoint with Confluence spec",
        detail: "Renamed access_token_ttl/refresh_token_ttl to *_ttl_seconds, removed authorization_code_ttl, changed max_refresh_count default 0→12, made scope_definitions.description nullable, switched client_scopes/client_grant_types ids to UUID, standardized client_secret_prefix to 8 chars, and added the POST create-client endpoint with broad unit/integration tests.",
        repo: "clientregistration",
        pr: "6",
        files: ["src/services/clientRegistrationService.ts", "src/database/database.ts", "src/dto/clientRegistration.ts", "openapi/openapi.yaml", "liquibase/changelogs/002-create-client-registrations.xml"],
      },
      {
        title: "Integrate Prisma and add /authenticate endpoint",
        detail: "Replaced better-sqlite3 with Prisma (async repositories, .gitignore/Dockerfile/README updates), and added POST /internal/clients/authenticate: authenticateClient verifies client_secret via verifySecret against clientSecretHash and returns invalid_credentials or client_not_active (403 with status) when the client is missing, mismatched, or status != 'active'.",
        repo: "clientregistration",
        pr: "7",
        files: ["src/controllers/clientRegistration.ts", "src/services/clientRegistrationService.ts", "src/routes.ts", "src/helpers/crypto.ts"],
      },
      {
        title: "Improve local-dev DB bootstrap script",
        detail: "Updated start-local.sh to remove the .env dependency, set a default DATABASE_URL for local SQLite, and generate/push/seed the Prisma database on first run.",
        repo: "clientregistration",
        pr: "8",
        files: ["start-local.sh"],
      },
    ],
    impact: [
      "Data model and API now conform to the enterprise Confluence OAuth spec, reducing later rework.",
      "The service can authenticate clients by secret and enforce active status, a prerequisite for the OAuth token flow.",
      "Migrating to Prisma modernized data access and enabled async repository operations.",
      "Local development no longer requires manual .env or DB setup.",
    ],
  },
  "2026-02-27": {
    narrative: "The client-registration service was bootstrapped with a mocked RETRIEVE capability under US2175010, establishing its initial database schema, read endpoints, and OAuth scope seed data.",
    changes: [
      {
        title: "Mock RETRIEVE operation for client registration",
        detail: "Added GET /internal/clients/:clientId and /internal/clients/:clientId/scopes controllers backed by a better-sqlite3 database module (scope_definitions, client_registrations, client_scopes, client_grant_types tables), a crypto helper using an env-var salt, DTOs/entities, and Liquibase changelogs seeding 12 enterprise-defined OAuth scopes.",
        repo: "clientregistration",
        ticket: "US2175010",
        pr: "2",
        files: ["src/controllers/clientRegistration.ts", "src/database/database.ts", "src/helpers/crypto.ts", "openapi/openapi.yaml", "liquibase/changelogs/005-seed-scope-definitions.xml"],
      },
    ],
    impact: [
      "Stood up the client-registration service skeleton with working read endpoints for client details and scopes.",
      "Defined the initial relational schema and seeded the canonical 12-scope catalog used by downstream OAuth flows.",
      "Provided a mocked but queryable RETRIEVE path enabling integration work before real persistence.",
    ],
  },
  "2026-02-20": {
    narrative: "Login/SSO hardening week in memberui: several small changes to make token and cookie retrieval send credentials cross-origin, plus an environment-URL migration to the 'health' subdomain. All changes authored in the InboundSSO and SecurityToken paths.",
    changes: [
      {
        title: "InboundSSO cookie request sends credentials",
        detail: "In InboundSSO.tsx the getIBSSOCookie GET call was changed from axiosInstance.get(getIBSSOCookieURL) to axiosInstance.get(getIBSSOCookieURL, { withCredentials: true }) so cookies are included when retrieving the IBSSO cookie.",
        repo: "memberui",
        files: ["src/components/InboundSSO/InboundSSO.tsx"],
      },
      {
        title: "APIC security-token calls include credentials",
        detail: "In SecurityToken.tsx both generateSecurityTokenV3 and generateSecurityTokenV3Async added withCredentials: true alongside the existing x-api-key header on the APIC token GET request.",
        repo: "memberui",
        ticket: "DE373404",
        files: ["src/utils/SecurityToken.tsx"],
      },
      {
        title: "package version adjusted",
        detail: "package.json version was changed from 1.0.75 to 1.0.73 as part of the same DE373404 fix.",
        repo: "memberui",
        ticket: "DE373404",
        files: ["package.json"],
      },
      {
        title: "Environment URLs moved to 'health' subdomain",
        detail: "ROUTEAETNET_URL and ROUTEAETNET_URL_1..5 were updated across prod/qa/qa2/qa3 .env files, e.g. www.aetna.com to www.health.aetna.com and www.sutterhealthaetna.myplanportal.com to www.health.sutterhealthaetna.myplanportal.com.",
        repo: "memberui",
        files: ["config/deploy-config/prod.env", "config/deploy-config/qa.env", "config/deploy-config/qa2.env", "config/deploy-config/qa3.env"],
      },
    ],
    impact: [
      "Ensures session/auth cookies flow with SSO cookie and APIC token requests, fixing credential-related SSO failures (DE373404)",
      "Aligns all non-local environments onto the health subdomain routing",
    ],
  },
  "2026-02-13": {
    narrative: "Single cloud-program commit in memberui enabling the InboundSSO login flow to obtain an APIC security token without an identityTransactionId, since that flow relies on the login_hint cookie instead.",
    changes: [
      {
        title: "Allow APIC token for IBSSO flow without identityTransactionId",
        detail: "In SecurityToken.tsx (both sync and async generators) the guard changed from `useAPIC && finalIdentityTransactionId` to `useAPIC && (finalIdentityTransactionId || isIBSSOFlow)` where isIBSSOFlow = callingFlow === 'IBSSOflow'; identityTransactionId is now only appended to URLSearchParams when present.",
        repo: "memberui",
        ticket: "US2179475",
        files: ["src/utils/SecurityToken.tsx"],
      },
    ],
    impact: [
      "Unblocks token generation for the InboundSSO login flow, which authenticates via the login_hint cookie rather than a transaction id",
    ],
  },
  "2026-02-06": {
    narrative: "Login defect week on accountmanagerui: reworked passwordless error screens, corrected AHMOBILE forgot-username/password page tags, and fixed which OTP failure message maps to which Adobe error constant. Note the US2161821 commit is passwordless login error messaging, not navigation tagging.",
    changes: [
      {
        title: "New passwordless error states",
        detail: "FormError.tsx added handling for error === 'invalidPhoneDob' and error === 'otpGenerationFailed', and reworded the no-account error into a 'You can:' list (Double check / Confirm your username) plus a 'New member?' create-account link; PasswordLessLogin.json added keys noAccountFoundNew, doubleCheck, confirmUsername, newMember, otpGenerationFailedTitle, otpGenerationFailedDesc, signInWithPassword.",
        repo: "accountmanagerui",
        ticket: "US2161821",
        files: ["src/components/passwordlesslogin/FormError.tsx", "src/assets/locales/en/PasswordLessLogin.json"],
      },
      {
        title: "AHMOBILE forgot-username/password page name",
        detail: "In LoginFormNative.tsx the analyticsSignInWithoutAPassword pageName for both forgot-username and forgot-password now uses 'am:mobile:login:secure_member_login' when appName === 'AHMOBILE' instead of the Find_User_Name/Reset_Password error-msg pageName.",
        repo: "accountmanagerui",
        ticket: "DE369835",
        files: ["src/components/Login/LoginFormNative.tsx"],
      },
      {
        title: "Full error text for mobile incorrect-credentials tag",
        detail: "In LoginFormNative.tsx the incorrect username/password branch now passes the complete localized error string (en and es) to analyticsError instead of the short 'am:mobile:sign_in:incorrect_username_error' tag.",
        repo: "accountmanagerui",
        ticket: "DE372412",
        files: ["src/components/Login/LoginFormNative.tsx"],
      },
      {
        title: "Corrected OTP failure error-constant mapping",
        detail: "In login/trackingConstants.tsx the errorName strings for login_OTP_verificationFailedWithContact and login_OTP_maxAttemptsAccountLocked were swapped so 'change delivery method' vs the 1-800 contact message map to the correct scenarios.",
        repo: "accountmanagerui",
        ticket: "DE372410",
        files: ["src/utils/analytics/login/trackingConstants.tsx"],
      },
    ],
    impact: [
      "Passwordless users get distinct, actionable messaging for phone/DOB mismatch and OTP generation failure",
      "Adobe analytics now report accurate page names and error text for mobile forgot-flow and OTP failures",
    ],
  },
  "2026-01-30": {
    narrative: "Built out Adobe analytics error tagging for the login NGA (one-time-code) flow, then immediately simplified it by dropping the Spanish error-string variants. Also added form-validation error tracking on the native login form.",
    changes: [
      {
        title: "Login form-validation error tracking (native)",
        detail: "In LoginFormNative.tsx, when username/password validation fails on submit, it now calls analyticsError(constants.error.login_formValidationError.errorName) before returning.",
        repo: "accountmanagerui",
        ticket: "US2171105",
        files: ["src/components/Login/LoginFormNative.tsx"],
      },
      {
        title: "NGA login error constants and wiring",
        detail: "trackingConstants.tsx gained login_formValidationError, login_OTP_codeExpired, login_OTP_verificationFailed(+WithContact), login_OTP_generationFailed, login_OTP_maxAttemptsAccountLocked and login_noVerifiedPreference (each with an _es variant); analyticsError calls were added in LoginForm.tsx and in NgaPreference/OtpCodeExpire/OtpPage/OtpTimeout, gated on valdiateMemberData.callingFlow == 'Login'.",
        repo: "accountmanagerui",
        files: ["src/utils/analytics/login/trackingConstants.tsx", "src/components/NGA/OtpPage.tsx", "src/components/NGA/OtpTimeout.tsx", "src/components/NGA/OtpCodeExpire.tsx", "src/components/NGA/NgaPreference.tsx"],
      },
      {
        title: "Dropped Spanish error variants for NGA login tags",
        detail: "The follow-up commit removed all login_*_es constants and the i18next.language conditionals in LoginForm and the NGA components, so login error tags always fire the English errorName; unused i18next imports were removed.",
        repo: "accountmanagerui",
        files: ["src/utils/analytics/login/trackingConstants.tsx", "src/components/NGA/OtpPage.tsx", "src/components/NGA/OtpTimeout.tsx"],
      },
    ],
    impact: [
      "Login-initiated NGA OTP failures (expired code, verification failed, generation failed, account locked, no verified preference) are now reported to Adobe",
      "Standardized on a single (English) error string per login NGA tag",
    ],
  },
  "2026-01-23": {
    narrative: "Removed the redundant siteerror analytics instrumentation that had been added the prior week, and standardized two navigation link names onto the 'am:' prefix.",
    changes: [
      {
        title: "Removed analyticsSiteError and all call sites",
        detail: "analytics.tsx deleted the analyticsSiteError() helper (which fired the 'siteerror' event with errorName/linkName/linkType/linkURL/pageName) and the linkURL field from analytics_init; its calls were stripped from LoginForm.tsx (~155 lines) and LoginFormNative.tsx (~85 lines).",
        repo: "accountmanagerui",
        ticket: "US2165750",
        files: ["src/utils/analytics/analytics.tsx", "src/components/Login/LoginForm.tsx", "src/components/Login/LoginFormNative.tsx"],
      },
      {
        title: "Link-name prefix standardization",
        detail: "header/trackingConstants CREATE_ACCOUNT_TOP_NAV.linkName and login/trackingConstants Login_Form.linkName changed from 'aetnahealth:web:top_nav:...' to 'am:web:top_nav:...' (create_account_select / signin_select).",
        repo: "accountmanagerui",
        files: ["src/utils/analytics/header/trackingConstants.tsx", "src/utils/analytics/login/trackingConstants.tsx"],
      },
    ],
    impact: [
      "Eliminated duplicate error events being sent to Adobe for login errors",
      "Consistent 'am:' link naming for top-nav sign-in and create-account tags",
    ],
  },
  "2026-01-16": {
    narrative: "Added site-error analytics tracking across login error branches (the change reverted the following week). Despite the accessibility ticket label, the diff is purely analyticsSiteError instrumentation.",
    changes: [
      {
        title: "analyticsSiteError instrumentation for login errors",
        detail: "analytics.tsx added the analyticsSiteError helper; LoginForm.tsx and LoginFormNative.tsx wired it into system-unavailable, username/password (attempts 1/2/n), LOGIN_ERROR_AM02/AM03 and other branches, passing submitLinkName, linkType, window.location.href and pageName from constants.page.Login_Form.",
        repo: "accountmanagerui",
        ticket: "US2161568",
        files: ["src/utils/analytics/analytics.tsx", "src/components/Login/LoginForm.tsx", "src/components/Login/LoginFormNative.tsx"],
      },
    ],
    impact: [
      "Login error scenarios briefly emitted a dedicated 'siteerror' Adobe event (removed the next week as redundant)",
    ],
  },
  "2026-01-09": {
    narrative: "Two quick AHMOBILE analytics-tag fixes on the native login form, adjusting the page name reported for forgot-username and forgot-password selections.",
    changes: [
      {
        title: "AHMOBILE forgot-flow pageName conditional",
        detail: "In LoginFormNative.tsx the analyticsSignInWithoutAPassword pageName for forgot-username and forgot-password was made conditional: 'am:mobile:login:secure_login_select' when appName === 'AHMOBILE'.",
        repo: "accountmanagerui",
        ticket: "DE369835",
        files: ["src/components/Login/LoginFormNative.tsx"],
      },
      {
        title: "Corrected AHMOBILE pageName value",
        detail: "The follow-up changed that AHMOBILE pageName from 'am:mobile:login:secure_login_select' to 'am:mobile:login:secure_member_login' for both forgot-username and forgot-password.",
        repo: "accountmanagerui",
        files: ["src/components/Login/LoginFormNative.tsx"],
      },
    ],
    impact: [
      "Fixed the mobile (ahmobile) forgot-password/forgot-username analytics page-name defect",
    ],
  },
  "2026-01-02": {
    narrative: "Small login-click tagging fix on accountmanagerui plus a trivial whitespace commit.",
    changes: [
      {
        title: "Login click uses submitLinkName",
        detail: "In LoginForm.tsx analyticsLoginClick now passes constants.page.Login_Form.submitLinkName (instead of linkName) for both the accountExists and normal paths; trackingConstants added submitLinkName: 'am:web:login:secure_login_select'.",
        repo: "accountmanagerui",
        ticket: "DE369795",
        files: ["src/components/Login/LoginForm.tsx", "src/utils/analytics/login/trackingConstants.tsx"],
      },
      {
        title: "Trailing whitespace",
        detail: "LoginForm.tsx added a trailing space/newline at end of file only.",
        repo: "accountmanagerui",
        files: ["src/components/Login/LoginForm.tsx"],
      },
    ],
    impact: [
      "Login submit click now tags with the correct secure_login_select link name rather than the top-nav sign-in name",
    ],
  },
  "2025-12-26": {
    narrative: "Added create-account navigation tagging in the header and reworked the login link-name constant.",
    changes: [
      {
        title: "Create-account top-nav tagging",
        detail: "Header.tsx now calls analyticsLinkClick(constants.link.CREATE_ACCOUNT_TOP_NAV.linkName) with a deliberate navigation delay so the tag fires before the next page's init wipes digitalData; header/trackingConstants added CREATE_ACCOUNT_TOP_NAV with linkName 'aetnahealth:web:top_nav:create_account_select'. login Login_Form.linkName was set to 'aetnahealth:web:top_nav:signin_select'. (Header.tsx also had large reformatting.)",
        repo: "accountmanagerui",
        ticket: "US2165750",
        files: ["src/components/Header.tsx", "src/utils/analytics/header/trackingConstants.tsx", "src/utils/analytics/login/trackingConstants.tsx"],
      },
    ],
    impact: [
      "Create-account selection from the top nav is now tracked, with a delay to prevent the tag being lost on navigation",
    ],
  },
  "2025-11-28": {
    narrative: "Accessibility/semantic-markup improvements and a large login-page CSS restyle under US2151146.",
    changes: [
      {
        title: "Semantic and a11y markup fixes",
        detail: "Header nav wrapper changed from <div> to <nav>; RegistrationPrompt heading given tagType='h2'; the decorative yoga image switched from role='img'+aria-label to aria-hidden='true'; Password and UserName inputs got autocomplete='current-password' and autocomplete='username'; footer logo tabIndex={0} removed.",
        repo: "accountmanagerui",
        ticket: "US2151146",
        files: ["src/components/Header.tsx", "src/components/Login/RegistrationPrompt.tsx", "src/components/Login/Password.tsx", "src/components/Login/UserName.tsx", "src/components/Footer.tsx"],
      },
      {
        title: "Login page CSS restyle",
        detail: "Large style updates (~786 insertions) to Login.css, RegistrationPrompt.css and index.css.",
        repo: "accountmanagerui",
        ticket: "US2151146",
        files: ["src/components/Login/Login.css", "src/components/Login/RegistrationPrompt.css", "src/index.css"],
      },
    ],
    impact: [
      "Improves screen-reader semantics (landmark nav, proper heading, hidden decorative image) and browser autofill on login fields",
      "Refreshes the login/registration page visual styling",
    ],
  },
  "2025-11-21": {
    narrative: "Login analytics constant work: churn on the linkType casing (ended capitalized 'Login') and refactor of RegistrationPrompt tags to use named constants.",
    changes: [
      {
        title: "linkType casing churn",
        detail: "trackingConstants Login_Form.linkType was toggled: set to 'Login', reverted to 'login', then set back to 'Login' across three commits, ending capitalized.",
        repo: "accountmanagerui",
        ticket: "US2138262",
        files: ["src/utils/analytics/login/trackingConstants.tsx"],
      },
      {
        title: "RegistrationPrompt tags use constants",
        detail: "RegistrationPrompt.tsx replaced hardcoded analyticsLinkClick strings with constants Who_Can_Create_Account, What_You_Need_For_Registration, Download_iOS_App and Download_Android_App, which were added to trackingConstants (note who_can_create_account_select spelling corrected from the earlier 'acount').",
        repo: "accountmanagerui",
        ticket: "US2138262",
        files: ["src/components/Login/RegistrationPrompt.tsx", "src/utils/analytics/login/trackingConstants.tsx"],
      },
    ],
    impact: [
      "Centralizes registration-prompt link names into trackingConstants and fixes a misspelled tag",
      "Finalized login linkType as 'Login'",
    ],
  },
  "2025-11-14": {
    narrative: "First contribution on the team (US2138262): wired up login help-dialog and registration-prompt analytics tagging. Refactored the help flow to route through a single Header handler.",
    changes: [
      {
        title: "Source-aware help-dialog analytics",
        detail: "Header.tsx handleOpenHelpDialog now branches on event.detail.source: 'login-help-button' fires 'am:web:login:get_signin_account_help_select' (or 'am:mobile:sign_in:help_select' on mobile), otherwise the generic 'am:web:help:help_select'/'am:mobile:help:help_select'. SignInHelpSection.tsx removed its own analyticsLinkClick and instead dispatches the openHelpDialog CustomEvent.",
        repo: "accountmanagerui",
        ticket: "US2138262",
        files: ["src/components/Header.tsx", "src/components/Login/SignInHelpSection.tsx"],
      },
      {
        title: "Registration-prompt click tagging",
        detail: "RegistrationPrompt.tsx added handlers wiring analyticsLinkClick for who-can-create, what-you-need, and iOS/Android app-download links (also using them in the onClick/onKeyDown handlers); trackingConstants Create_Account.linkName set to 'am:web:login:create_account_select' and linkType set to 'login'.",
        repo: "accountmanagerui",
        ticket: "US2138262",
        files: ["src/components/Login/RegistrationPrompt.tsx", "src/utils/analytics/login/trackingConstants.tsx"],
      },
    ],
    impact: [
      "First team commit; establishes login help and registration-prompt analytics tagging and consolidates help-dialog opening through a single Header event handler",
    ],
  },
}
