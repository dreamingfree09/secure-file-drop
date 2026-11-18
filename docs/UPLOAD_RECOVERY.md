# Legacy upload outcome recovery

Issue70 / SFD-R5-P1-UPLOAD-RECONCILIATION-20261118. This candidate starts at
accepted master `c2b2900503381c6bce3d2ba677f54ee5ae23be85`. It corrects the
controlled lost-response finding; the original Issue68 timeout cause remains
unknown. PR69 and its historical failed reports remain unchanged.

After metadata creation, the browser keeps the exact original UUID in the
current session. A failed/aborted HTTP upload or non-success response does not
cause another metadata creation, upload or deletion. It performs at most three
authenticated `GET /user/files/{id}` reads, with five-second deadlines covering
headers and JSON bodies and 250 ms pauses only for pending/stored states.

The endpoint uses the established authenticated UUID-backed principal and
filters by both ID and owner. Foreign and missing records return the same404;
environment administrators retain their existing registered-account restriction.
No filename search, administrator-list fallback or schema change is introduced.
The exact lookup does not depend on the listing's latest100 records.

Only hashed/ready status with the original UUID, exact safe-integer byte count
and valid native SHA-256 matching an independently computed browser digest can
recover success. Recovery then enters the existing single link-creation path.
A verified failed state produces a failure notice; pending/stored, missing,
malformed, unavailable, mismatched or unverifiable evidence remains:

> Upload result unconfirmed — refresh/check status; do not resubmit yet.

WebCrypto requires a complete digest buffer. This recovery deliberately caps
that buffer at32MiB; a larger legacy file remains unconfirmed after an uncertain
response, without allocating the file. The separate32MiB-chunk resumable flow
and its100GiB protocol are unchanged. This is not large-file qualification.

The in-memory original-identity guard prevents repeated submission of an
uncertain file within that session. Reload does not automatically resend or
issue a link; the existing owned listing provides manual readback. No private
identity, filename or capability is persisted in browser storage by this fix.
Logout/session changes clear retained identities and abort recovery; epoch
checks run before and after response/body parsing and digest computation.

## Isolated acceptance

The new R5-P1 workflow reuses only uniquely owned disposable hosted
PostgreSQL/RustFS/HTTPS resources. It includes six fresh-account rounds, genuine
server-committed response loss, delay, malformed-body rejection, a request stopped
before server receipt, unavailable readback, an explicitly transport-injected503
readback, logout/account switching with a paused real status response, duplicate
action/reload guards and owner/unknown/authentication checks. It preserves the
existing paired restore and real BFCache scenarios. No production endpoint is
used and no50/100GiB test is claimed.

The old CDP pattern `/upload?*` treated `?` as a wildcard and also matched the
background GET `/uploads/resumable`; a delayed callback could survive detachment.
The replacement filters exact origin, method, path and original ID, tracks each
request/response stage, drains callbacks before disable/detach and records only
categorical error stages/status/counts. Every residual interception error fails
qualification. A warning cannot be counted as a clean delayed-response pass.

The canonical producer PR records actual source revisions, failed/passing
execution, artifacts and independent Aether review. Unit tests are not a
substitute for hosted acceptance. No merge, deployment, Rorschach/Proxmox access,
Railway operation, original-engine start, credential, backup or trust change is
authorised by this candidate.
