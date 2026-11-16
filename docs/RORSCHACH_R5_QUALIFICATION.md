# R5 Rorschach qualification — preservation-first NO-GO

Work SFD-RORSCHACH-R5-QUALIFICATION-20261116. Codex produces; Aether reviews.
This is source/fixture qualification and an installation decision record, not
permission to provision, install, expose, move data or change Railway.

## Verified source and current decision

Actual master `c2b2900503381c6bce3d2ba677f54ee5ae23be85` is the normal PR67
merge, with ordered parents `9e368c4fe4fca2fababc5eecbe81d456f87a23e5` and
`a169d729071af7dd70bf72be6aa139b65854da94`. Tree
`feeeb699e29867de1f7eeb561446cf1b88c63bd6` equals independently accepted source.
Aether acceptance6904726015 and integration6904798023 retain Issue68 and real
BFCache/off-host/host/50–100GiB gates. No second merge is required.

All five actual-master workflows and twelve jobs are terminal SUCCESS:

| Workflow | Run | Read-back evidence |
| --- | --- | --- |
| Core |43786345286| Go1.26.11 tests/vet/race/build, zero reachable advisories, lint0; canonical BIGINT/BYTEA backend and native Windows |
| Windows |43786345387| backend143/browser27/Go291/portable17; zero required skips/failures |
| Managed/resumable matrix |43786345280| actual-master candidate jobs; managed Chromium/restart/restore; real1GiB/32 and10GiB/320 requests with matching downloaded SHA-256 |
| Storage security |43786345307| positive attestation, TLS/privacy and parser/concurrency checks |
| Read-only preflight |43786345330| accepted utility safety regressions |

The matrix's historical comparison jobs select pinned7c6137a, while its candidate
jobs select actual c2b2900. R4's worker/PR-specific workflow does not trigger on
master; its two accepted exact-head runs remain separate evidence. Neither is
substituted for actual merged-master validation. Full run links and new R5
results belong in the exact-revision producer PR. Generic opt-in skips and
unreachable module advisory findings are not zero-risk certification.

| Readiness | Decision | Reason |
| --- | --- | --- |
| Accepted application source | GO for further isolated qualification | Normal accepted merge and actual-master checks verified |
| R5 test harness | Pending actual hosted results | Six small fresh accounts/transfers, delayed/lost response and actual BFCache observations; no large files |
| Rorschach infrastructure/install | NO-GO | No authenticated host/guest inventory or dedicated allocation verified |
| Recoverability | NO-GO | No independently owned off-host destination/custody/controlled restore established |
| Public/production release | NO-GO | HTTP530, Issue68, BFCache, real network, capacity and50/100GiB gates remain |

## Actual access and public routing evidence

Local read-only discovery found the Windows OpenSSH/PuTTY clients, but no
user `.ssh` directory, system SSH configuration, configured ssh-agent service
or PuTTY saved session. No private keys, passwords, tokens or credential files
were opened. No guessed IP, SSH username or saved RDP target was probed.

Computer Use listed existing windows, then stopped because it could not safely
verify the browser URL. Browser inspection stopped; no cookie/profile database,
authentication-dialog automation or alternate browser route was used to recover
a session. Authenticated Proxmox access is therefore **unavailable/unverified**.
The Owner subsequently confirmed that Rorschach is not up yet. This is an
Owner-reported availability fact, not an independent hardware inventory. No
host command or preflight was executed; no command is needed from the Owner now.

One credential-free normal-system-trust HTTPS GET to the previously recorded
public origin `https://rorschach.cc/`, observed2026-11-16T01:48:23Z, returned530,
server Cloudflare, no redirect,164ms. Bounded body-prefix SHA-256:
`8b31cb188328e6e72620b4a6038d6e099bd71456045df93650f7156ee3b0f394`.
No precise Cloudflare1xxx cause was extracted. HTTP530 can represent1033 or1016;
it does not distinguish an offline connector, DNS failure or other routing
configuration. It is not authenticated evidence about Proxmox or the intended
SFD origin. The earlier root-domain route was associated with Heimdall; never
silently repoint it to this application.

Authoritative references:
[HTTP/1xxx mapping](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/),
[tunnel troubleshooting](https://developers.cloudflare.com/tunnel/troubleshooting/).
Read existing connector state, selected hostname/DNS mapping, origin TLS/SNI,
connector egress and approved route privately after access is established.
Do not print `systemctl status cloudflared`, raw service command lines, rendered
Compose, tunnel configuration or logs publicly: they may contain tokens.
No restart, route edit, DNS/firewall change or certificate bypass is proposed.

## Minimum Owner continuation — one verified step

**Environment: the existing trusted Proxmox web administration interface,
Rorschach node → Shell. Not Windows PowerShell, WSL, a VM or a container.**

**Postponed because Rorschach is not up.** Once the host is actually available,
the first verified-context step would be only:

```sh
pveversion -v
```

Return the version output privately, with any identifying labels omitted.
Do not send credentials, browser session material or tokens. This establishes
the actual Proxmox node context before issuing any further inventory command.
If no trusted Proxmox console is available, the access method itself is the
first blocker; do not guess a public administration address or open a port.

### Subsequent read-only inventory, not commands to run blindly now

After node identity is verified, collect one step at a time: `qm list` and
`pct list` for existing guests; `pvesm status` for configured stores; CPU model,
load, MemAvailable and existing guest allocations; exact candidate disks,
filesystems, pool health, snapshots, thin-provisioned commitments and actual
allocation; bridges/VLAN/private management and connector guest location.
Keep names, addresses, device paths, serials and raw configs in private custody.
Public evidence must use opaque labels and nonsecret aggregate measurements.

The accepted PR56 script is unchanged, Git-source-pinned at accepted60626d9
and current master. Its SHA-256 is
`28f04cc8642c824b47c033ed091700357052f8301b94da9178e7bcb65b7ed45b`.
It performs no shell/subprocess/network calls or filesystem writes. Only run
that exact utility after identifying its existing source and each authorised
existing storage path; never guess `/var/lib/vz` or a mounted pool. It reports
logical CPUs, total RAM and statvfs capacity/available bytes under opaque labels.
It does not report free RAM, VM inventory, filesystem type/health, commitment,
ownership, IOPS, off-host location, access or backup feasibility. Running it on
this Windows machine would not qualify Rorschach and is not claimed.

## Capacity and dedicated VM decision

No actual host model/version, VM ID, CPU/RAM headroom, filesystem, pool free
bytes, backup destination or network topology is verified. **Safely consumable
Rorschach allocation currently established:0 bytes.** This means no allocation
is authorised/proven, not that the server has zero free space.

Use a separately owned Linux amd64 VM with independent application engine,
containerd/root directories, private networks and new dedicated volumes. The
Proxmox host and existing services are not installation targets. Reviewed
runtime constraints are Docker28+ and Compose2.30+, Python3.11+, systemd and
the pinned images in `deploy/rorschach/compose.yml`. Actual supported guest
release/package versions, installation source and host compatibility require
fresh qualification; no package or VM is installed by this work. Active backend
build/toolchain is Go1.26.11; the older deployment document's Go1.26.10 sentence
is stale and must not override Dockerfile/go.mod or the accepted master.

Actual Compose declares backend512MiB memory/128 PID caps and Go384MiB soft
memory target. PostgreSQL, RustFS and proxy do not have explicit service memory/
CPU caps in this file. This is an incomplete runtime resource budget, not a
measured minimum VM size. Prepare reviewed guest and service limits before
installation without silently editing this accepted runtime in an assessment.
The service limits are caps, not RAM reservations or measured peak host usage.
Budget the sum of configured service caps plus guest OS/page cache, build
scratch, transfer buffers, monitoring and an explicitly retained host reserve.
CPU/RAM oversubscription, ballooning, storage contention and snapshots require
owner-approved limits and measured headroom; total CPU/RAM alone is insufficient.

For a planned new file of size F, conservatively budget up to2F for multipart
parts and completed-object overlap until the pinned provider's measured behavior
proves otherwise. A drained cold checkpoint and separate restored copy each
need another F. Thus an illustrative single-file same-host qualification
envelope is4F plus DB/WAL/dumps, metadata/IAM, OS/build/log space and a retained
reserve:200GiB for50GiB,400GiB for100GiB **before those additions**. A checkpoint
with incomplete multipart state may need a larger envelope, up to6F. These are
planning scenarios, not measured minimum requirements or permission to consume
reported free space. CoW snapshots/thin provisioning do not create independent
capacity; account for write amplification and committed future growth.

An independent off-host encrypted checkpoint needs its own capacity for the
entire retained pair and version history. A client generating and retaining a
source and downloaded file needs up to2F separately. None of these allocations
is established. Do not run tests against existing production disks, reduce
backup retention or reserve all `available_bytes` to make a number fit.

## Complete recovery contract and failure domains

The [accepted deployment design](RORSCHACH_DEPLOYMENT.md) disables the existing
database-only backup/file cleanup. That is not a production backup service.
Before initial writes, bind the guest, datasets, source and image digests,
schema/feature modes, operator and destination in a reviewed private manifest.

1. Stop new intake and prove no active transfers/ambiguous completion. Drain
   or preserve complete multipart/session state. Stop only the new approved
   app, then checkpoint PostgreSQL and RustFS consistently while storage is
   stopped. Do not stop an existing host service during this assessment.
2. Preserve a logical PostgreSQL custom dump (users, password hashes, sessions,
   invitation/audit and schema13–16 provenance, file ownership/hash and resumable
   ledgers) and the entire compatible RustFS data/IAM/metadata tree. Pair hashes,
   timestamps and schema identities; an object-only or database-only backup is
   insufficient. Dumps contain secrets and never belong in GitHub artifacts.
3. Preserve exact source, immutable images, feature flags, nonsecret manifests,
   private config, scoped/root storage and PostgreSQL identities, administrator
   hash, session/download signing keys, TLS keys/chains, issuer/CRL ledgers and
   independently recoverable encrypted key custody. Do not re-create accounts,
   reset passwords, silently rotate keys or use the unrecovered historical CA.
4. Encrypt/authenticate the complete pair and secret bundle; verify an
   independent custody recovery method. Copy to a genuinely separate physical
   destination, retain prior versions, and verify checksums/readback. Another
   VM/pool on Rorschach shares host failure; attached storage is not proof of
   host-loss or site-loss recovery. Another machine may be off-host but still
   shares building/power/theft/fire risk. Classify each destination explicitly.
5. Restore into a new isolated guest/engine/volume set without routing or write
   access to the source. Restore the exact paired provider layout, DB and key
   material; do not start a scheduler against originals. Validate strict TLS,
   readiness, administrator and ordinary login, quota/owner denial, session and
   link/invitation revocation, unfinished transfer recovery, native hashes and
   actual downloaded bytes. Keep rollback source and evidence immutable.
6. Release installation only after independent review of the actual controlled
   off-host restore. No such restore exists for Rorschach in this assessment.
   Hosted same-runner paired restores prove a mechanism, not host-loss DR.

RPO, RTO, retention, backup scheduler, alerting/renewal responsibility and
geographically independent recovery remain undecided. No real backup/data
operation is authorised or executed here.

## 50/100GiB and residential path gates

| Check | Grounded limit or required evidence |
| --- | --- |
| Protocol |100GiB=107374182400 bytes;32MiB chunks;3200 parts (50GiB=1600), below10000-part cap |
| Request path | Actual zone/body policy must admit32MiB; default Free/Pro100MB is not proof of this zone's setting |
| Upload deadlines |90s part context and5min HTTP read;32MiB takes22.37s at12Mbps before overhead, requiring sustained throughput and interruption testing |
| Client preprocessing |Browser reads full source manifest before upload; bound memory to chunks and measure local read cost |
| Account quota |R4 ordinary accounts have10GiB;50/100GiB require separately authorised synthetic-only quotas/capacity, not real-user changes |
| Worker |8h streaming finalisation context; measure full native hashing/provider completion and concurrency against dedicated storage. A custom file-only helper has a separate2min limit and temporary-file requirement; do not substitute it for the bundled streaming path |
| Downloads |30min backend context,31min write and32min Caddy write limit; each request needs measured Range/resume and exact bytes |
| Uplink |At12,000,000 bits/s,50GiB≈9h56m31s and100GiB≈19h53m03s one way before overhead |
| Full uninterrupted download |100GiB in30min needs≈477Mbps,50GiB≈239Mbps;12Mbps transfers only≈2.51GiB in30min |
| Links/session |24h bearer lifetime/inactivity/reauth must cover start delay, resume and retries; form-POST downloads need actual browser continuation testing |

Do not enable a giant legacy single multipart request. Public validation must
exercise the actual tunnel, strict origin TLS, Host/SNI, real client-IP policy,
cache bypass, long idle/read behavior, Range206/416/If-Range and SHA-256 across
interruption/reauth/expiry. Baseline1/10GiB hosted transfer success does not
demonstrate residential throughput,50/100GiB or browser long-download recovery.
No large file is generated by R5. Cloudflare reference:
[request size](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/4xx-client-error/error-413/),
[connection limits](https://developers.cloudflare.com/fundamentals/reference/connection-limits/).

## Issue68 and real history qualification

`tests/release/browser.cjs` retains the original R4 headless-shell browser mode
for six fresh invited ordinary accounts with small
synthetic files: four normal rounds, one1500ms response delay, one response loss
after a real HTTP200 upload. TLS remains normally validated. Browser CDP pauses
only the owned `/upload` response; it does not fake a successful server result.
Authoritative owned listing/native hash and downloaded bytes determine whether
the operation committed. Manual refresh recovery is recorded separately from
automatic reconciliation and from an incorrect failure message.

A separate full Chromium new-headless process is used with Playwright's default BFCache-disable
argument removed. Actual `pageshow.persisted` is required for positive admin
and recipient BFCache cases. Receipt/password clearing, fresh identity and
other-tab logout are checked. A reload/nonpersisted history transition is
reported, never called a positive BFCache pass. See
[Playwright full Chromium](https://playwright.dev/docs/browsers#chromium-new-headless-mode),
[Chrome no-store/BFCache](https://developer.chrome.com/docs/web-platform/bfcache-ccns),
[DevTools response interception](https://chromedevtools.github.io/devtools-protocol/tot/Fetch/).

Reports contain fixed paths/statuses, bounded timing, booleans and counts only;
no emails, passwords, cookies, filenames, IDs, raw headers or bearer URLs.
The fixture completes its separate paired restore before the final gate checker
fails on any unmet qualification. A collected report or green collection step
is not a release PASS. No known failure is waived or counted as a pass.

The historical timeout's original cause remains unknown. A deterministic
injected response-loss result, if found, is a distinct supported scenario,
not proof that it caused the original event. Six trials are a bounded diagnostic
sample, not a production reliability/confidence guarantee. Exact outcomes,
failures, skips, source and artifacts belong in the producer PR. Any confirmed
application correction requires a separate reviewed implementation decision.

## Exit and rollback

There is no host rollback because no host mutation is performed. Preserve all
original repositories/branches, VHDXs, Proxmox guests/stores, Railway, PKI,
credentials and backups. Hosted cleanup is limited to newly owned fixture
projects. Publish one exact-revision R5 PR and request Aether review. Keep it
unmerged and installation NO-GO until missing access, allocation, response-loss/
history, independent restore and real external/large-file gates are resolved.
