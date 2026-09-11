# Fuck Radar MVP

Live: https://fuck-radar-demo.sn9ynhtcbc.chatgpt.site
Original local-only demo: https://fuck-radar-demo.sn9ynhtcbc.chatgpt.site/demo/

## Product scope
Two invitation-only profiles: Lena Golubitskaya and Denys Lapin. A participant signs in with their own ChatGPT account and redeems a one-time invitation. Profile ownership is unique and persists across devices. There is no impersonation switch in the MVP.

Profiles and intentions are editable. Mutual likes unlock server-persisted messages; the client polls every 3 seconds while visible. Blocking removes both likes and closes reading/sending. Unblocking does not restore mutual likes. Withdrawn likes close the chat. Original photo assets are supplied by the project owner. Ages are not invented in the MVP.

## Runtime
Cloudflare Worker ESM with a D1 binding named DB. SIWC identity is provided by the trusted Sites dispatcher headers; never expose this Worker through a deployment that accepts these headers directly from untrusted clients. The dispatcher owns sign-in, sign-out and callback routes.

All API reads require identity except session status; data routes require a redeemed profile. API writes verify same-origin requests and JSON. Queries are prepared. Messages have a unique per-sender client ID for retry deduplication; insert authorization and rate limit are checked in SQL. Chat is not end-to-end encrypted. No geolocation, user uploads, general signup, email login, notifications or admin inbox are included.

## Setup and validation
Node 24+: `npm ci`, `npm test`, `npm run build`.
Schema: `db/schema.ts`; `npm run db:generate` generates Drizzle migrations. Existing applied migration files are immutable. Deployment applies migrations; there is no runtime schema creation.

Set `INVITE_LENA_HASH` and `INVITE_DENYS_HASH` as server secrets containing the SHA-256 hex digests of distinct cryptographically random 32-byte invitation codes. Raw codes must never be committed. The initial invite URL uses a fragment: `/#invite=CODE`. The client clears it from the address and uses sessionStorage only across the sign-in redirect. Invitation hashes are compared server-side. After redemption, only the assigned ChatGPT user can use that profile.

Before sharing, send each invite only to its intended participant. A link holder can bind the unclaimed profile to their ChatGPT account; identity is not independently verified. Adult confirmation is self-declared. Recovery/reassignment needs an explicitly authorized database operation and is outside this two-person MVP.

Tests run the actual API with SQLite and two distinct authenticated user identities. They cover invitation reuse, adulthood, CSRF, unauthorized requests, ownership, mutual likes, chat persistence, idempotency, validation, rate limiting, blocking and revocation. Real-device ChatGPT sign-in must be completed by participants.

## Automatic welcome
As requested by the owner, activation of both profiles creates mutual likes and one clearly labelled system welcome message. The operation is transactional and idempotent. Existing blocks are respected. Later withdrawn likes are never recreated. The reserved non-UUID client ID identifies the system event; API responses attribute it to `system`, and client message validation prevents spoofing it. The first view opens the chat when matched.
