# R5-P2: failed master gate and bounded security correction

Work SFD-R5-P2-SECURITY-GATE-20261228. Producer Codex; independent reviewer
Aether. This is the separately reviewable correction required by Phase A.
It does not claim that Phase B qualification or protected-master acceptance
has passed. The complete producer PR owns final revisions and actual results.

## Verified receipt

Master `bc91c41626ca018420e38fd1d255800e1c6326e7` normally merges PR71 with
ordered parents `c2b2900503381c6bce3d2ba677f54ee5ae23be85` and
`c02dee5bccf8adef8151dd8f414496c32e9f4c8b`. Its tree
`61ccd6174cb4cdd527872f8aa6eb9b97e0fe64c2` equals accepted PR71 source.
PR69 remains historical evidence and is not modified.

All five push workflows were created on28 December2026:

| Workflow | Run | Actual result |
| --- | --- | --- |
| Core CI |52339542529| FAILURE: two security-gated jobs failed |
| Windows companion |52339542676| SUCCESS |
| Managed/resumable matrix |52339542739| SUCCESS |
| Read-only preflight |52339542558| SUCCESS |
| Storage security |52339542608| SUCCESS |

Core jobs161879024653 and161879024570 both reported five reachable standard
library advisories under Go1.26.11. Lint in the generic job and real-backend
execution in the canonical job were skipped after the failed security gates.
The latter's missing artifact is a secondary consequence, not another app
failure. Other successful functional suites cannot replace this failed gate.

## Authoritative remediation and source changes

The Go vulnerability database published these records on8 December2026:

| Advisory | Area | Fixed versions relevant to this branch |
| --- | --- | --- |
| [GO-2026-7052](https://vuln.go.dev/ID/GO-2026-7052.json) | HTTP trailer handling | Go1.26.12, x/net0.64.0 |
| [GO-2026-7051](https://vuln.go.dev/ID/GO-2026-7051.json) | HTTP IDNA processing | Go1.26.12, x/net0.64.0 |
| [GO-2026-7049](https://vuln.go.dev/ID/GO-2026-7049.json) | HTTPS proxy pooling | Go1.26.12 |
| [GO-2026-7039](https://vuln.go.dev/ID/GO-2026-7039.json) | Multipart header retention | Go1.26.12 |
| [GO-2026-7037](https://vuln.go.dev/ID/GO-2026-7037.json) | Media-type parameter allocations | Go1.26.12 |

These are source/advisory and scanner findings; no exploit reproduction is
needed or supplied. The correction raises the root and storage-helper module
minimum to Go1.26.12, updates x/net to0.64.0 and its required x/crypto0.60.0,
x/sync0.25.0, x/sys0.50.0 and x/text0.44.0 graph. Go generated and verified module
checksums normally; no checksum/TLS bypass or unrelated SDK upgrade.

The default container builder, Rorschach builder and fixture subprocesses select
Go1.26.12. The canonical workflow reads go.mod instead of retaining its own
older version. The Rorschach builder uses the public official tag
`golang:1.26.12-alpine3.24` pinned to index SHA256
`331a6c8bb44067c328e5bf9b1dece056b1583432ece8f14fd160166c12fc98ef`.
The Docker Hub metadata also identifies Linux/amd64 manifest
`a04f08a0419e7c990de54ba771f8c313132fba42950480fe601c5396b212811e`.
No existing image, engine, container or deployment is replaced.

The new toolchain contract rejects an affected module floor, stale fixture
compiler, stale canonical selection, stale/default or unpinned container
builder, and affected root/helper x/net versions. It checks the actual selected
compiler. Nine synthetic drift regressions run without changing source files.
The existing R5-P1 regression is enabled for this security branch and build/
module changes; it must pass the compiler/advisory checks before runtime tests.
These are candidate remediation regressions, not a claim of new master R5-P2
acceptance. Existing six-gate/browser/BFCache checks remain unchanged.

Local tools use a checksum-verified portable Go1.26.12 in a new private temporary
directory, without installed-software, PATH, registry or Windows trust changes.
The official archive SHA256 is
`9c7ccefaccc9865cc5493fb02f6eddc053d45acbc6e86f30ab6c400613d7fcf4`.
Application/test connection variables are removed from local child processes.
The first local scan reports zero reachable vulnerabilities and one module-only
advisory; this is not a claim of zero advisories in all dependency code.

Local Windows Go tests failed backup hard-link/symlink assertions because the
restricted process lacks link privileges. All paths were new t.TempDir fixtures;
no historical backup was accessed. Preserve those failures. Do not elevate
Windows privileges or skip the assertions; supported Linux hosted execution is
reported separately. Source review, local checks, hosted regression, Aether
acceptance, integration and actual-master acceptance remain separate states.

## Safe long-download recommendation (no runtime changes)

The current signed GET download uses a30-minute request context; the HTTP server
write deadline is31 minutes and the reviewed Caddy write deadline32 minutes.
Code-protected POST /receive-download also uses30 minutes. At the previously
measured approximate12,000,000 bits/s,50GiB takes9h56m31s and100GiB19h53m03s,
before overhead. Only about2.51GiB fits30 minutes at that ideal rate. Existing
1/10GiB hosted uploads/downloads do not establish residential50/100GiB support.

The signed GET path already supports one byte range, provider ETag/If-Range,
validated Content-Range/size and206/416. Its ETag is the **provider's object
validator, not the native whole-file SHA256**. A stale If-Range or unsupported
range can fall back to full200: a resuming client must never append that body
to existing bytes. It must restart safely or stop. Verify exact returned range,
total size and validator, then final byte count and independent native SHA256.
Do not mark416 complete unless the entire expected file and digest verify.

Prefer a separately reviewed downloader using bounded sequential ranges and
private checkpoint state, rather than extending all timeouts to a day. A64MiB
range takes about44.7s at12Mbps before overhead;100GiB needs1600 such ranges.
Each request must fit measured transport limits, use normal TLS and preserve
the stable file/validator/hash identity. Bound memory, concurrency, retry count
and temporary disk use. Publish the final file only after whole-file verification.
This recommendation has not been implemented or capacity-tested here.

Signed links default to300s and cap at86400s; the function actually accepts
smaller positive TTLs despite its older minimum60s comment. Expiry is checked
on each new request. A20-hour ideal transfer has little24-hour margin for start
delay, reduced goodput and retries. Keep capabilities bounded; do not globally
extend bearer expiry or renew revoked authority automatically. A later reviewed
continuation design must reauthorise renewal, retain revocation lineage, bind
the original file and digest, and fail closed when renewal/status is unavailable.

Managed revocation is checked before every new full/ranged request, before
storage access. It does not promise to stop an already open response. Bounded
ranges limit the unchecked interval; immediate in-flight cancellation would
need its own design/tests. Legacy unmanaged bearer links are not individually
revocable and must not inherit managed-link claims.

The protected invitation POST path currently ignores Range and returns full200.
It reserves one of only three download attempts before streaming; interruption
still consumes that attempt. Do not split it into1600 requests or weaken access
codes/attempt limits to claim resume. Protected long-file delivery needs a
separately reviewed logical-download/session design with durable accounting,
bounded renewal/bytes/concurrency and per-request expiry/revocation checks.
Existing raw bearer/managed links must not be substituted silently for code
protection. Actual browser/Windows restart and interruption acceptance remain
required before declaring that design usable.

## Exit gates

Master software status remains NO-GO while its mandatory security run fails.
Candidate results belong to the producer PR. Aether must accept the exact
security correction before any governed integration; then every mandatory
workflow must pass on the actual resulting master before Phase B proceeds.
The new R5-P2 qualification branch/PR must start at that newly accepted master.

Rorschach infrastructure/production remains NO-GO: host availability/capacity,
owned storage, public HTTPS routing, actual off-host paired database/object/
configuration/secret recovery and50/100GiB transfers are unverified. No host
access, boot, install, network/CA/trust, Railway, real-account/data or backup
operation is authorised here. The original historical Issue68 timeout's cause
remains explicitly unknown. PR69 and its failed reports remain preserved.
