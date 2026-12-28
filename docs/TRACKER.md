## Final desktop review — 2026-10-17

SFD-DESKTOP-FINAL-REVIEW-20261017. All received PR #25/#26 paths and actual assertions reviewed; retained exact-revision CI/artifacts independently re-read by the producer. No new confirmed application defect; this update adds documentation only. [Continuity](CONTINUITY.md#final-desktop-review-and-integration-preparation--2026-10-17) and the complete [PR #26 handover](https://github.com/dreamingfree09/secure-file-drop/pull/26) record exact proposals, test evidence and merge preparation. The [fifteen-step operator checklist](WINDOWS_COMPANION.md#operator-acceptance-checklist--final-review-2026-10-17) is prepared and wholly unexecuted. Aether's independent exact-revision acceptance and GHP-01 gate remain required; no merge was performed. Existing production/advisory/storage/reconciliation/recovery gates persist.

## Windows companion — 2026-10-17

Owner-authorised implementation is on separate codex/sfd-windows-companion-20261017, received core proposal 6f7c57dada6bac670baa0d676c7ac025f69a3f98. [Companion scope, architecture, limits and acceptance](WINDOWS_COMPANION.md). Local Windows: 32 platform/security/lifecycle checks plus 14 HTTP protocol checks and three release HTTPS-policy checks passed; Go/vet/race/native checks passed. Hosted actual TLS/backend results and exact revisions are in [PR #26](https://github.com/dreamingfree09/secure-file-drop/pull/26); visual tray/file-picker/Explorer/clipboard journeys remain unexecuted. Independent Aether review, integration and full interactive Windows acceptance are outstanding. No public-production or arbitrary large-file claim.


## Delegated core acceptance closure — 2026-10-17

SFD-OWNER-DELEGATED-COMPLETION-20261017; [PR #25](https://github.com/dreamingfree09/secure-file-drop/pull/25). Exact integrated source: 8d54031c26ec10027ecebadd754f34996d55e8dd. [Continuity](CONTINUITY.md#delegated-completion-integrated-acceptance-and-bounded-core-closure--2026-10-17) records immutable execution, retained artifacts, preservation and open production gates.

| Supported behavior | Actual bounded evidence |
| --- | --- |
| Login, active/revoked sessions, owner isolation, administrator controls | M24 default 15 and RustFS 18, route/owner/session subtests and root unit/race checks |
| Multipart validation, size/request envelope, empty/truncated uploads, byte/hash integrity | Existing actual backend/native flows, boundary/negative cases and five native vectors |
| Signed links/expiry, real browser upload/download/logout, actual proxy TLS and request limits | M24 default/RustFS suites; seven script tests additionally verify session UI isolation |
| SQL cancellation, concurrency locks, COMMIT uncertainty, active/idle shutdown and restart | Explicit default/RustFS subtests; four real synthetic COMMIT acknowledgement fault cases |
| Bounded checkpoint/copy/cold restore, pre-write and coherent post-write rollback | Exact-M24 six-phase rehearsal, no failed/skipped phase, four source/six rollback files |
| Scoped storage identities, denials and cleanup | RustFS S3 contract and rehearsal; every deletion checks labels; independent before/after labelled-resource inventories are empty |
| Dependency inventory and build quality | Source scans, retained nested IAM JSON, native/build/vet/race/lint/docs passed; runtime advisories remain as documented |

[Exact-M24 acceptance](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38982360717): contract 18/18, rehearsal 6/6, zero failures/skips; hosted IAM vet/mod verify/three pre-network guards passed, go test reports no test files. [M24 default CI](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38980742094): 15/15. Historical PR-only acceptance is not used as integrated evidence. The workflow-only proposal has passing [push](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38982360670) and [PR](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38982399215) CI.

Bounded development-side core closeout is complete as producer evidence; Aether independent acknowledgement and PR #25 integration are pending. The Windows tray companion is the next authorised stage and is not complete. No large-file capacity or public-production readiness claim: default-MinIO advisories, backend-storage TLS, capacity/slow-client tests, operations/security ownership/rotation, historical schema/ownership, combined cross-host recovery, real-data migration and deployment gates remain open.

## RustFS preparation and synthetic migration — 2026-10-16

SFD-RUSTFS-ADOPTION-20261016-CODEX. Producer/branch owner: Codex; recipient/independent reviewer: Aether. The Owner authorised this exact 12-path package, subject to [Aether's conditions](https://github.com/dreamingfree09/secure-file-drop/pull/23#issuecomment-6223093103), following the [producer decision package](https://github.com/dreamingfree09/secure-file-drop/pull/23#issuecomment-6222462366). New worker branch codex/sfd-rustfs-adoption-preparation-20261016 starts at exact evaluation 0349bc0c8f6b7f9b34dc8b68d850efa946c79950; its draft PR targets codex/sfd-storage-evaluation-20261016. Accepted master 0c63d33b037f4720789353ecc0d0ecf6e2c5f9a7, PR #22 head 4a9b6c5ee9a7b0f6390e62f0465636daa42a2a23 and PR #23 head/base remain unchanged.

Implementation: 92cba68c2dd6969fccbe58337218d874d8d3c2a5; separate workflow installation: db87d5c37000d33c4f7560436063fae7e8a798c3; static-analysis refinement: ec1e47f7fb01656eb0f65f1dbee374c7cb861f82. Only opt-in preparation/configuration/test and nested IAM module paths changed; Go application, native code, schema, UI, root dependencies, default Compose and existing acceptance tests/workflows are unchanged. [Deployment](DEPLOYMENT.md#rustfs-preparation--isolated-synthetic-rehearsal-only) explains the generated distinct identities, exact RustFS 1.0.2 immutable pin, private test-network HTTP boundary, ownership guards and six-phase rehearsal.

Evidence-only refinement 4167a233aaaf7e8ead64564a28b71005672a2c4f adds exact built source-MinIO/backend/RustFS image IDs to the sanitized rehearsal artifact, alongside the immutable vendor manifest and executed binary identity. Local fixture compilation and zero-issue lint passed; the exact final-head rerun and artifact identity readback are recorded in the draft PR handover.

Initial exact code-head [preparation CI 38968347629](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38968347629) passed all three jobs: nested IAM 117200300785, existing RustFS contract 117200302565 (18 scenarios, 124.87 seconds), and new migration 117200303023 (6 phases, 240.95 seconds). Both dedicated runtime jobs had zero failures/skips and no cleanup errors. All phases executed: real authenticated/native-hashed source uploads; consistent quiesced PostgreSQL checkpoint; scoped logical copy; pre-write rollback pair; unchanged application against a fresh PostgreSQL + cold-restored RustFS pair with real Chromium/new upload; post-write/delete reconciliation into another fresh rollback pair. Source had four files including empty/small/two 5 MiB + 17-byte objects and explicit two-part completion. Endpoint-only reversal demonstrated three missing additions and one stale deletion. Coherent rollback had six files; every owner/key/lifecycle/size/SHA-256 and exact object byte set matched, and the original source/checkpoint remained unchanged. Initial source checkpoint SHA-256: 0e3aa0cf3654e985d40baa8962c7fbf3a42b7db7f82f48f95ee056d98cf9d8cc. Actual RustFS binary SHA-256: c016a7ed7913d53f6c78f4a53855d13a3886c57ac2c809482eb6169d46fd2d09.

[Existing CI 38968347529](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38968347529) passed unchanged default-MinIO acceptance (117200299805; 15 scenarios, 264.74 seconds), Go/native/security/lint (117200300192) and documentation (117200300197). Its separate opt-in RustFS rehearsal was explicitly skipped once; that skip is not migration evidence. Unit-mode local/CI runs intentionally skip both opt-in top-level container tests; zero-skip claims apply to the two dedicated preparation runtime jobs. Local Go tests/vet/race/build, five native vectors and zero-issue lint passed; initial lint-only diagnostics were corrected within the authorised test path before hosted execution. Windows Docker remains unavailable; no local container acceptance is claimed.

Nested IAM: compatible refresh to Prometheus v0.315.0, minio-go v7.0.99, x/crypto v0.58.0 and x/net v0.61.0. Explicit go test ./... reports no Go test files; vet/mod verify and three synthetic guard rejection cases passed, and real signed provisioning/scoped denials ran in the rehearsal. Fresh local and CI source inventories each retain one module-only [GO-2026-5932](https://pkg.go.dev/vuln/GO-2026-5932) OpenPGP advisory with no fix; affected OpenPGP packages are not imported. Zero package/symbol/initialization findings were observed, including the four former Prometheus initialization traces. No advisory is suppressed. Candidate runtime scan: Alpine backend 17/storage 35 packages, zero queried secfix matches; official Rust release SBOM 1,158 recognized Cargo entries, zero advisory matches; backend binary zero symbol/package findings and one module-only finding. Rust binary symbol reachability is unsupported; these inventories are not absence-of-vulnerability certification. Archived MinIO remains restricted to trusted isolated synthetic fixtures.

Preservation: the no-origin original checkout remains at 853b865e30872964a556c225335eb2191928972b with its one tracked-change/four untracked entries; WSL feature/v2-enhancements remains clean at 2b8e56de4b79e2508125ca02c18455ae88dee7f6. C:/Dev/secure-file-drop/.qodo was not accessed. No mappings, remotes or protected refs changed. DEVLOG is append-only: original 14,783-byte prefix/blob 4f976745c6ab14e8ad79963ba81eb5075e35444c is verified byte-identical before/after append.

Producer preparation and bounded synthetic acceptance are complete. Final exact published revision, all final-head CI/job identifiers, full 12-path inventory and remote-content readback belong to the new draft PR handover. Aether revision-specific acknowledgement, integration and final vendor adoption remain pending. No merge, production migration or deployment occurred. Sanitized CI artifacts retain manifests/test results for 14 days; raw checkpoint/configuration/secrets/full volumes remain runner-local and disappear with hosted runner disposal.

Outstanding gates: production backend-to-storage TLS (frontend HTTPS does not secure this hop); representative capacity/maximum-file testing; production topology/maturity; storage security-update ownership/credential rotation; existing-data/schema/ownership reconciliation; combined cross-host DR; production migration/cutover; public deployment; protected-branch integration; final vendor adoption approval. The blocked authentication-bypass experiment remains excluded and unexecuted. RustFS is a qualified candidate in preparation; no public-production readiness is claimed.

## Community storage evaluation — 2026-10-16

SFD-STORAGE-EVALUATION-20261016-CODEX is an Owner-authorised evaluation only, on separate codex/sfd-storage-evaluation-20261016 from exact reviewed application 4a9b6c5ee9a7b0f6390e62f0465636daa42a2a23. [PR #23](https://github.com/dreamingfree09/secure-file-drop/pull/23) targets the reviewed producer branch; PR #22, accepted master 0c63d33b037f4720789353ecc0d0ecf6e2c5f9a7 and all preserved checkouts/work remain unchanged. The [canonical storage evaluation](STORAGE_EVALUATION_20261016.md) records pinned SeaweedFS 4.48, triggered RustFS 1.0.2 fallback, actual outcomes, advisory residuals and migration/rollback proposal. The bounded evaluation is complete: both candidates pass functional/permission/browser/recovery checks; SeaweedFS 4.48 is unsuitable for current adoption because shipped security updates remain, while RustFS 1.0.2 is compatible with specified conditions. Final exact SHA/CI/readback and pending independent Aether acknowledgement are in PR #23. Owner/Aether must decide whether to authorise a separate RustFS adoption/configuration and migration-rehearsal proposal; adoption, public deployment, real-data/schema/ownership reconciliation, capacity and whole-service recovery gates remain open. No production configuration or dependencies have changed.

# Focused corrections — 2026-10-16

Work ID: SFD-DEEP-CORRECTIONS-20261016-CODEX. Owner-approved implementation following [Aether's assessment review](https://github.com/dreamingfree09/secure-file-drop/pull/22#issuecomment-6204810242). Base master: `0c63d33b037f4720789353ecc0d0ecf6e2c5f9a7`; received assessment: `1f30bb374420d3285ebdaac0c192240897c5d0f4`. [PR #22](https://github.com/dreamingfree09/secure-file-drop/pull/22) carries the exact final-revision handover; the [canonical correction appendix](DEEP_REVIEW_20261015.md#approved-correction-status--2026-10-16) supplies evidence and limits.

| Finding | Current disposition |
| --- | --- |
| F1 | Awaiting storage decision; confirmed affected source, runtime bypass unexecuted |
| F2 | Fixed: complete single-file multipart framing, error latch, bounded cleanup; empty/actual-size contract retained |
| F3 | Fixed: entire 16 KiB JSON envelope and one-value validation on all four endpoints |
| F4 | Fixed: request cancellation and bounded affected SQL, verified with real PostgreSQL fixtures |
| F5 | Fixed: migration-owned resources released, shared pool preserved; repeated/small-pool/error tests |
| F6 | Fixed: obsolete root executable removed normally, ignored future output, documented source build |
| F7 | Application/runtime remediation verified; archived storage advisories remain unresolved |
| F8 | Fixed within tested scope: actual proxy limits/TLS/canonical origin/port and explicit network |
| F9 | Fixed: clear credential fields, abort owned requests, reject stale callbacks; seven script tests and real browser |
| F10 | Fixed: accumulating/redacted validator and native stdout failure handling, synthetic/vector/sanitizer regressions |

Verified code/test/CI revision `709942ee7a490a9d36c647760a21c4c74bd2c51c`: both [push](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38830402197) and [PR](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38830407424) CI passed all jobs; all 15 real-stack scenarios ran, including real Chromium, proxy, native byte equality and PostgreSQL fault/pool/cancellation checks. Local Go/race/vet/lint/native/sanitizer/script checks passed. Actual application binary: zero symbol/package findings and one unused-module finding; actual storage: 75 advisory IDs (51 symbol, 4 package-only, 20 module-only). Both rebuilt Alpine inventories had zero queried secfix matches. Bounded COMMIT uncertainty, native readiness and active-transfer shutdown checks are documented in the canonical appendix. Local Docker remains unavailable; CI supplies the real disposable stack/browser evidence. No bypass test, existing-data operation, master integration or deployment.

Outstanding decisions/gates: maintained free/open-source storage (recommend a separate SeaweedFS Community evaluation, RustFS alternative), candidate qualification/migration/rollback, existing-schema/ownership reconciliation, maximum-size/slow-client capacity, public TLS/ingress and whole-service recovery. Temporary storage isolation does not close F1/F7. Independent acknowledgement and later integration remain pending. Earlier records below are dated history.

---

# Deep assessment — 2026-10-15

Work ID: SFD-DEEP-REVIEW-20261015-CODEX. Affected accepted revision: `0c63d33b037f4720789353ecc0d0ecf6e2c5f9a7`.

See the canonical [deep assessment report](DEEP_REVIEW_20261015.md) for findings and the operating matrix; [PR #22](https://github.com/dreamingfree09/secure-file-drop/pull/22) is the exact-revision handover. Review tests/evidence only: production code and dependencies are unchanged. Truncated multipart and JSON-envelope regressions fail on the accepted implementation. Storage/advisory applicability, SQL cancellation, migration connections, stale artifacts and browser/diagnostic limitations are recorded without implying runtime exploitation.

Assessment is complete pending Aether/Owner review of the proposed correction package. Implementation and master integration are not authorised. The following quality-closeout and milestone records are preserved as dated history; current acceptance is bounded by the new report.

---

# Quality closeout — 2026-10-15

Work ID: SFD-QUALITY-CLOSEOUT-20261015-CODEX. Base: `1a0f7715faa89c53fcec266f59e43cad9b1a057b`. Producer: Codex; independent review: Aether in “GitHub workflow implementation”. See [continuity](CONTINUITY.md) for checkout preservation and decisions; the owned PR is the complete final-revision handover.

## Confirmed findings and fixes

| Area | Baseline finding | Correction / evidence |
| --- | --- | --- |
| Roles and ownership | Any session could call admin routes; file ownership was ignored and metadata attributed to admin | Signed administrator marker, route guards, active-user checks, principal-owned metadata and owner-filtered list/upload/link queries |
| Sessions/logout | No server logout/revocation; empty secret/subject accepted | Persist only token hashes, random signed session IDs, server revocation and cookie expiry; migration 4; stronger startup secrets |
| Links | Expiry second still accepted; forwarded headers trusted | Expired at now >= exp; canonical configured origin or direct request fallback |
| Bounds/filenames | Negative/zero/unset bounds could disable limits; declared size used for downloads; unsafe attachment interpolation | Finite default, reject invalid bounds, independently bound payload/envelope, actual stored/hash counts, basename/control validation and MIME attachment formatting |
| Lifecycle/storage | Concurrent uploads could both act on pending; admin deletion used UUID instead of object_key; storage failure could orphan bytes | Transaction row locks; cleanup skips locked rows; exact object keys; object deletion before metadata; retain failed rows on errors |
| Schema/migrations | Admin listing queried absent updated_at; standalone runner omitted versioned users schema | Query actual columns; shared embedded migration command; immutable old migrations |
| Native/container | Legacy e2e could silently fall back to Go; runtime omitted libcrypto3 | Native-only acceptance, five asserted SHA-256 vectors, matching Alpine build/runtime and explicit shared library |
| Browser | Admin UI shown to ordinary users; metric field mismatch; no logout; static path broke local source run; false E2E encryption claim | Role-aware actions/list, real logout, correct counter names, configurable repo-relative assets, corrected privacy wording |
| Tooling/dependencies | CI Go 1.20 vs module 1.24; masked failures and unsafe e2e resources | Go 1.26.9, maintained lint configuration, no failure masking; unique labelled disposable resources and mandatory opt-in e2e CI |
| Dependency scanner | Reachable pgx and x/text advisory paths | pgx v5.9.2 and x/text v0.41.0; post-fix scan reports zero reachable vulnerabilities |

## Actual producer validation

- Baseline safe unit packages, go vet and backend/native builds passed on Go 1.24.11. Legacy Docker e2e was not executed because it used a fixed port, incomplete cleanup and Go hash fallback.
- A temporary export of the exact base reproduced failures in missing-secret/empty-subject sessions, exact download-expiry boundary, upload configuration bounds and untrusted-forwarded-origin handling. New regression tests pass against the changed source.
- Patched Go 1.26.9: go test ./... -v -count=1 passed the unit packages. The Docker package explicitly **skipped** without SFD_E2E=1; this is not full-stack acceptance.
- go vet ./..., go test -race ./internal/... ./cmd/... -count=1, backend compilation and make -C native test passed. Native checks assert empty, abc, multiblock, million-a and binary vectors plus CLI/I/O failures.
- go run golang.org/x/vuln/cmd/govulncheck@v1.9.0 ./...: zero reachable vulnerabilities after fixes; 2 imported-package and 30 module-only advisories remain outside detected calls. This does not certify all dependencies or container images.
- Baseline reachable advisories: [GO-2026-6629](https://pkg.go.dev/vuln/GO-2026-6629), [GO-2026-5970](https://pkg.go.dev/vuln/GO-2026-5970), [GO-2026-5004](https://pkg.go.dev/vuln/GO-2026-5004). Traces enter via pgx connection normalization / SQL sanitization. The HTTP SQL here is parameterized and does not use dollar-quoted literals; no remotely exploitable injection was demonstrated. Dependencies were patched rather than assuming those paths safe.
- Browser observations: actual static login and registration screens rendered; empty registration and 73-byte passwords rejected; corrected privacy wording verified. The temporary loopback server was verified by listener/process identity, then stopped. Successful login/upload/download through the browser is **blocked**, not inferred from static rendering.
- Local opt-in full-stack execution was attempted and **failed before resource creation** because the local Docker Desktop engine pipe is absent. Starting the installed backend failed initializing its inference socket and then timed out. Host repair/settings changes are outside scope. No assignment database, bucket, volume or container was created locally.
- golangci-lint v2.14.0: zero issues. Local Markdown target verification and Node syntax verification of the actual inline UI script passed; external URLs were not checked. Final GitHub container/full-stack results will be recorded in the PR before handover.

## Remaining decisions and acceptance limits

Existing ownerless files stay administrator-only; historical ownership cannot be safely inferred. Unknown manually migrated users schemas require a reviewed reconciliation plan. No existing database or storage was inspected or migrated. Existing private files, local notes and alternate feature work are preserved as recorded in continuity.

No public deployment, large-file throughput claim, production TLS/proxy certification, backup restore, native library/OS advisory audit or roadmap feature delivery is claimed. The hashing subprocess uses temporary disk, a 2-minute timeout and a 5-minute upload deadline; representative maximum-size load validation remains required.

The draft [PR #21](https://github.com/dreamingfree09/secure-file-drop/pull/21) is published; its handover carries the final full SHA, complete scope, latest CI outcome and producer completion state. Next action after successful publication readback is Aether's independent review at that exact revision. Master integration remains unauthorised.

## Historical milestone tracker received from the baseline

The following dated baseline snapshot is preserved. Its Complete statuses are historical claims, not fresh acceptance results; current evidence above and the PR take precedence.

---

# Secure File Drop – Implementation Tracker (MVP)

This tracker is the source of truth for implementation progress. A task is only considered complete when its acceptance criteria are met and a commit exists that demonstrates it.

## Milestone 0 – Repository & Documentation Baseline

Status: Complete

Acceptance criteria:
- Repository initialised with Git
- Project folders exist: docs/, journal/, cmd/, internal/, web/
- README.md exists with project overview
- docs/SPEC.md exists with MVP scope
- docs/TRACKER.md exists and is up to date

## Milestone 1 – Local Dev Environment (Docker Compose)

Status: Complete

Acceptance criteria:
- docker-compose.yml exists
- Services start successfully:
  - PostgreSQL
  - MinIO
  - Backend API (placeholder)
- A single command starts everything locally
- Health checks show containers are running
-PostgreSQL and MinIO are running via Docker Compose and that the MinIO bucket sfd-private exists.

## Milestone 2 – Backend Skeleton (Go)

Status: Complete

Acceptance criteria:
- Go module initialised
- Backend builds successfully
- Basic HTTP server responds at /health
- Structured logging enabled (request id per request)

## Milestone 3 – Authentication (Single Admin)

Status: Complete

Acceptance criteria:
- Admin user is created via environment variables or a one-time bootstrap command
- Login endpoint issues a secure session (JWT or signed cookie)
- Auth middleware protects upload endpoints
- Unauthenticated requests are rejected correctly

## Milestone 4 – Upload Pipeline (Backend + MinIO)

Status: Complete

Acceptance criteria:
- Authenticated upload endpoint accepts a file
- Upload size limit enforced (backend)
- File stored in MinIO (private bucket)
- Metadata stored in PostgreSQL
- Upload returns file id and basic metadata
- Explicit lifecycle enforcement (pending → stored → failed)
- Fail-fast configuration validation
- Streaming-only handling (no full buffering)
- DEVLOG entry exists documenting a real production failure and resolution

## Milestone 5 – Integrity Utility (C) + Integration

Status: Complete

Acceptance criteria:
- C utility compiles on your machine
- Utility computes SHA-256 for an input file
- Backend calls the utility during upload
- SHA-256 is stored in PostgreSQL for each file
- Upload fails cleanly if hashing fails

## Milestone 6 – Signed Download Links + Expiry

Status: Completed

Acceptance criteria:
- Backend generates a signed token for a file id with expiry time
- Download endpoint validates token and expiry
- Download streams file from MinIO
- Invalid or expired tokens are rejected correctly

## Milestone 7 – Minimal Web UI (Upload + Link Display)

Status: Complete

Acceptance criteria:
- User can log in
- User can upload a file
- User receives a download link
- UI displays recent uploads

## Milestone 8 – Public Exposure Hardening (Day-One Safe)

Status: Complete

Note: Canonical public base URL handling for signed links implemented and committed as fce217b; remaining proxy hardening tasks still pending

Acceptance criteria:
- Reverse proxy configured for HTTPS-only
- Rate limiting configured
- Max body size configured at proxy
- Basic security headers enabled
- Cloudflare fronting confirmed (DNS + proxy)

## ## Milestone 9 – Public Exposure Hardening (Reverse Proxy Layer)

Status: Complete

Acceptance criteria:
- Reverse proxy deployed in front of the backend
- HTTPS termination confirmed end-to-end
- Backend API is not directly exposed to the internet
- Maximum request body size enforced at proxy level
- Rate limiting enforced at proxy level
- Basic security headers applied (e.g. HSTS, X-Content-Type-Options)
- Public access validated through the proxy only
- Behaviour verified via real requests
- DEVLOG entry exists documenting configuration, validation, and any issues encountered


### CI storage dependency follow-up

[First CI at 91ca11c](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38797545857) passed Go/native/race/vulnerability/lint/docs, but full-stack setup failed to pull the historical MinIO image. Its cleanup correctly refused an invalid resource identity caused by mixed stdout/stderr; the harness now captures IDs from stdout only. That run's disposable hosted runner was discarded; no local resources were involved. [Official community sources](https://github.com/minio/minio) are source-only and archived. The pinned source image and pending production maintenance decision are recorded in continuity. At that checkpoint full-stack acceptance was still pending the corrected CI run; a failed setup is not an application pass. The [PR handover](https://github.com/dreamingfree09/secure-file-drop/pull/21) carries the final revision and latest acceptance result.

### Full-stack restart and UI follow-up

The corrected pinned-source run built the real storage/runtime images and passed the API/security flow through the intentional storage outage, then failed waiting on the pre-restart ephemeral host port. The harness now re-reads and verifies the owned container's loopback binding after restart instead of assuming an ephemeral port remains fixed. The failed run is retained as evidence, not represented as acceptance.

Logout also clears previous file/link/input/metric UI state; generation checks prevent delayed list/upload responses from rendering into a later account. Dedicated Node session/escaping unit tests cover these contracts. They are distinct from actual browser and full-stack observations.

Final lint configuration also checks test files without an errcheck exclusion. Environment/multipart setup errors are checked; transfer/read errors remain assertions, with only routine teardown closes explicitly ignored.

### Verified real-container acceptance

[CI run 38799681132](https://github.com/dreamingfree09/secure-file-drop/actions/runs/38799681132) at `8668a727c2dbf7bcc7980c125934b371b980bd0e` completed all three jobs successfully: Go/native/UI unit/vet/build/race/vulnerability/lint checks, documentation targets, and the mandatory real-container upload/native-hash/signed-download flow. Full-stack negative cases include ownership/roles, tampered and expired links/sessions, concurrency, native-tool failure, private storage, outage/retry, cleanup and attachment headers. Resource cleanup returned without ownership errors. Later documentation/test error-checking changes do not alter production behavior; the PR handover records the final revision's CI readback.


## 2026-10-20 current acceptance status — SFD-FULL-E2E-ACCEPTANCE-20261020

Development close-out and integration remain pending exact Aether acceptance and the current continuity gates. Historical milestone labels (including public exposure Complete) do not establish current public production readiness. Canonical and legacy workers preserve separate ancestry. Real browser/Windows/schema/storage results, known advisory applicability, failed/unexecuted tests, rollback restrictions and the minimal remaining Owner visual procedure are maintained in the canonical PR handover and [continuity](CONTINUITY.md). No live adoption or merge is claimed.


## Final lineage reconciliation — 2026-10-20

Work SFD-FINAL-RECONCILIATION-20261020. [Technical contract/source assessment](LINEAGE_RECONCILIATION.md) and [immutable received-source/evidence inventory](../tests/acceptance/evidence/reconciliation-20261020.json) record the exact canonical/legacy ancestry, confirmed migration-version collision and proposed fail-closed guard, repeated exact-image42-check recovery per layout, retained preservation limits and the material legacy deletion/cleanup findings. One unified supported implementation and operational image acceptance are **not established**; independent Aether source/security/selected-port acceptance is pending. Integration/live adoption remain HOLD. The actual live schema is11/BYTEA, not the tested proposed12. No live migration, environment rewrite, backend recreation, real-record/object mutation, protected-ref integration or Owner visual acceptance occurred. Final new proposal SHA/CI/readback and Aether review request belong to its PR handover; PR28/29 remain preserved and unmerged.

Follow-up source review corrected the initial public-only preflight to use the same active migration connection; eleven real PostgreSQL race subtests now pass, including custom search paths and exact row/metadata preservation. Independently executed deletion regressions **FAIL on both successor and recovery images**: successful admin deletion leaves the object, and owned deletion with unavailable fixture storage forgets metadata. The reproducible test and sanitized evidence are retained with the technical assessment. These operational preservation failures prevent adoption; image equality and42 positive recovery checks per layout do not waive them. No live backend or data operation was performed.


## 2026-10-23 — PR35 final correction candidate

Aether [6376185325](https://github.com/dreamingfree09/secure-file-drop/pull/35#issuecomment-6376185325) requires three P2 corrections at exact base66e9df9d4b3cc1a7bc6f240cd83de928af051020/tree4868ca8fc5bca1a121b29ddeba28410416a327a4. Dedicated worker `codex/sfd-pr35-final-corrections-20261023` preserves that PR35 ref and all seven normal canonical merges; dependent [PR36](https://github.com/dreamingfree09/secure-file-drop/pull/36) is the single current GHP-01 producer handover. Implementation43c1631a8522f1644ce3df25e6c31880ed7045a1 forwards cleanup configuration with disabled defaults, separates short registration SQL operations from bounded cancellable SMTP delivery, and restores outcome-based download success/byte/error metrics. No schema, authentication, role, ownership, signed-link, Windows/native or TLS policy change. SMTP acceptance and database commit are distinct: a post-delivery database/network failure remains a reported failure, not distributed atomicity.

[Sanitised correction evidence](../tests/acceptance/evidence/pr35-corrections-20261023.json) records original-source regression failures, all14 corrected real PostgreSQL/storage/SMTP events with zero skips,21 Compose checks, full lint0/seven enforcement tests, vet/build/advisory/browser-unit/config/native checks and ordinary176-pass unit/race runs with15/11 explicitly non-acceptance fixture skips. Application source7880ca51ddda4f362e6f9c65d799ba78cf816b2d builds new successor084afb9ff9ecd6244f24e795e86f35cd8d328130915bc44aa0d96ebfe0e356f2 and artifact recovery4c60abc87c6d5b2b9d56f95b3d3255f1b5900695de7554ab2ca4cfe5dde47c07. Independent copy and no-cache pinned-compiler reproduction match backendf4dc65ff58a23f1026f19b9d1eb542e70ee35a2a8d9e3c3862d044263b58f4a1/native3cd81bf959aca7364d646a99f0cc8498b43729cc896ea80a0a6cd861591015ab in both. Old970c/bb37 pair is superseded for final adoption. Recovery is artifact-only; shared software defects require a preserved-data backend-only fail-closed stop and independently reviewed forward fix, never schema metadata downgrade or rejected images.

At this dated record, new exact-head CI, full dual-layout/F196/browser/backup-recovery/actual HTTPS metrics, fresh Windows strict TLS/preservation and independent final acknowledgement are executing or pending; final actual results, hashes, CI artefacts and complete changed paths belong in PR36. Initial fixture PostgreSQL temporary-Unix-readiness race failed before tests; its two verified owned containers were stopped and retained with their volumes/network. Replacement fixture passed14 events and ownership-verified disposal. Initial recovery Docker build misinterpreted a bare local ID as a registry name; corrected verified local-tag build passed without executing an application. Neither failure is concealed or treated as acceptance.

No six-service change, live cleanup enablement, real database/object/credential mutation, TLS/root/CRL change, original checkout/history overwrite, protected merge, actual-master test, live adoption or genuine Owner GUI acceptance. Preserve all seven earlier backups and later legitimate backups, retained failed resources and original Owner tray/settings. CRL1001 renewal remains due2026-10-28T18:10:29Z, expiry2026-10-29T18:10:29Z. Aether must accept the exact corrected revision/images and mandatory gates before normal dependency-ordered integration; test actual integrated master and fresh preservation/traffic/backup-idle/private-policy/recovery/TLS/25s backend-only adoption gates before replacement. Registered UUID-backed Windows Quick Send and Owner-only picker/clipboard/Explorer/cancel/exit remain pending. Storage maintenance/security ownership, backend-storage TLS, capacity/topology/historical reconciliation/cross-host recovery and public deployment gates remain open. No public production-readiness claim.


## 2026-11-04 — Issue50 scoped Railway privacy correction

Work ID SFD-RAILWAY-POSITIVE-ATTESTATION-20261104; base4db7fe592072e24e193a20b2cc9574f15297f47b. [Implementation and operating gates](../docs/RAILWAY_STORAGE_ATTESTATION.md) define an opt-in exact-staging HTTPS positive same-object/listing attestation with mandatory cleanup. Default GetBucketPolicy behavior is preserved. Fixed live diagnostic is operation_unsupported; PostgreSQL/volume/bucket remain untouched and the redacted mode patch is unapplied. Source-pinned hosted security/full-stack results and final SHA belong in the PR handover. Independent exact-revision review, actual merged-source acceptance and harmless backend-only startup precede any domain/mail trial. No master integration, live probe, account/secret change, host Docker/WSL/VM/PKI/trust/backup or real-data operation occurred in this preparation.


## 2026-11-04 — PR51 XML denial review correction

Received139490c324b1217044278e66df870c3570f9cbd2; review4467498559 confirms Decode skips leading non-XML data. The corrected parser validates every leading token before DecodeElement, restricts raw outside-root whitespace and XML declaration syntax, and retains all status/identity/TLS/cleanup checks. The SDK matrix expands46 to62 within the existing five methods; full-stack Go259/backend124/browser27/portable17 counts are unchanged. A source-pinned Go overlay regression must fail against139490c and pass against the correction without overwriting source. Final exact revision/CI/receipts belong in the PR handover. Independent acceptance remains pending; no protected merge, Railway change or live probe occurred.


## 2026-11-04 — PR51 raw declaration-separator correction

Review4467963500 confirms that encoding/xml also accepts adjacent declaration attributes. Received99d6a09688b7bc2b41aee1ad8629b4dbdfe21fa2 is superseded for acceptance. The correction uses an anchored linear-time raw grammar for ordered XML1.0 UTF-8 declarations, with mandatory literal XML whitespace between attributes and matched quote pairs. Four malformed separator cases plus one legal-spacing positive expand the existing matrix62 to67; five methods/Go259 and all previous integration counts remain unchanged. The pinned overlay gate now requires original139490c prefix failure AND99d6a09 adjacent-encoding/standalone failures, then corrected67-case success. Final exact-head CI/review remains in the PR; no live/provider/master changes.


## 2026-11-04 — Complete S3 denial element subset

The separator finding applies to ordinary XML element attributes too. The accepted S3 Error subset now permits no element attributes except one standard S3 default namespace on the root; foreign namespaces, directives and interior processing instructions fail. Canonical namespaced Error remains positive coverage. Six additional cases expand67 to73 within the same five methods; Go259 and all prior acceptance counters are unchanged. A third pinned cfc1ad6 overlay must reproduce adjacent root/Code attribute acceptance before corrected73-case success. This closes the same permissive-parser class without inventing a general XML parser. Provider replies outside the documented subset fail closed and require independent compatibility review; no live operation or protected merge.


## 2026-11-04 — actual-master acceptance diagnostics and checkout portability

PR51 is integrated as5d826096e824577b6adff640311a254402d51e47 after Aether6637297525. Its actual-master CI41877368160 fails one BYTEA administrator-browser wait; six other jobs pass. Source integration is complete, deployment is held. The failure is retained, not reclassified as flaky or passed.

Correction work SFD-MERGED-MASTER-ACCEPTANCE-DIAGNOSTICS-20261104 adds bounded fixed-path/status diagnostics and a reproduced CRLF test-loader correction only. Browser19/SDK5/docs39/syntax checks pass locally; full exact-head hosted acceptance and independent review remain pending. Production source/limits are unchanged. Railway patch remains unapplied; original data/engines/trust/backups are preserved and genuine email/domain/transfer/recovery gates remain open.


## 2026-11-04 — Issue53 protected-invitation errors and focused form correction

Issue53 correction is in progress from4d19a552 on codex/live-invitations-ui-20261104: fixed private mail-error categories and a scoped responsive invitation form. Local browser-script22, pinned Railway SDK5 and documentation39 checks pass. Hosted exact-head/full-stack/Windows/storage evidence, independent Aether review, actual merged-master tests, bounded deployment and genuine permitted-mailbox invitation/download remain required. See [continuity](CONTINUITY.md#2026-11-04--issue53-protected-invitation-errors-and-focused-form-correction) and the complete correction PR handover; publication alone is not delivery.


### Issue53 exact-head fixture correction

Initial candidate1b55b807 passes the new provider unit cases, but hosted CI41937746538/job126950413370 fails two G101 findings for hard-coded synthetic Resend test keys. The tests now construct those non-secret fixture values using the established repository convention. No scanner suppression, annotation, production change or failed-run rerun is used. Exact-head replacement CI and all prior acceptance gates remain mandatory; the failed result is retained.


### 2026-11-05 — Issue53 exact-count enforcement

The provider regression addition contributes20 Go pass events (two parent tests plus18 subcases). The unchanged full-stack baseline259 therefore becomes279; the portable fixture and its hosted workflow retain exact equality, zero skips/failures and every existing lineage/lifecycle/COMMIT counter. Update the workflow expectation in its own commit under AGENTS.md; do not disable or loosen any check. Exact-head artifacts must confirm the actual count. Browser27/backend124 and the additional isolated invitation UI14 remain separate.


## 2026-11-12 — R3 managed-link management

PR65 API integrated normally at7c6137aa4db0e8a92f35d3541d16a271c79d298a after
independent Codex review of Aether source and seven successful PR workflows.
Actual-master full-stack revalidation is separate. Codex-owned browser source
adds status/expiry, complete paged history, private filename filtering and
confirmed individual revocation. The PR handover records exact candidate and
terminal hosted results; do not infer acceptance/deployment from this entry.
See [managed sharing](MANAGED_SHARING.md), [continuity](CONTINUITY.md) and the
[next onboarding assignment](REGISTRATION_INVITATIONS_NEXT.md). Independent
Aether acceptance of the browser candidate remains mandatory. Real50/100GiB,
authenticated Rorschach access, off-host recovery and public deployment remain
outstanding. Railway and all original installations/data are preserved.


## 2026-11-13 — R4 administrator-authorised registration

Actual PR66 master9e368c4fe4fca2fababc5eecbe81d456f87a23e5 passed all mandatory
merged-source checks. The [new R4 candidate](REGISTRATION_INVITATIONS.md)
provides opted-in issuer-only invitation management, explicit no-email browser
registration, ordinary10GiB accounts, digest-only capability/audit storage and
atomic one-use redemption. Current source/hosted result identities belong in
the separate draft PR; independent review/integration remain pending. Preserve
default schema13/14/15, existing records, deployment and recovery boundaries.


## 2026-11-18 — R5-P1 implementation candidate (Issue70)

Bounded [legacy upload recovery](UPLOAD_RECOVERY.md), exact owned-file status
lookup and fail-closed CDP interception acceptance are implemented on a new
Codex branch from c2b2900. PR69 and retained failures are preserved. Actual hosted
results and exact source identity belong to the new draft implementation PR;
independent review is pending. No source readiness claim substitutes for blocked
Rorschach, off-host recovery, public HTTPS or50/100GiB release qualification.


## 2026-12-28 — R5-P2 Phase A security correction

Actual masterbc91c416 has four successful workflows and failed core52339542529.
[Separate correction and release gates](R5_P2_SECURITY_GATE.md): patched compiler/
module floors and container/fixture consistency; independent review required.
Software master NO-GO and infrastructure NO-GO remain. Do not claim the blocked
Phase B master qualification has executed. No production or installation changes.
