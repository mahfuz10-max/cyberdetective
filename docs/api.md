# HTTP API

All routes use the Node runtime. Responses containing account or application data are private and uncached. The browser uses the same-origin cookies issued by the server. Never put a client secret in a request from application JavaScript.

## Reads

| Route | Access and result |
| --- | --- |
| GET /api/init | Creates a guest cookie if necessary. Returns public catalog, daily ID and UTC day, current profile, auth availability and top 50 weekly and all-time scores. Includes no stage answers or lesson answer indexes. |
| GET /api/auth/github | When configured, starts GitHub OAuth using a signed state cookie, PKCE and redirection. |
| GET /api/auth/callback/github | Verifies state, exchanges the provider code server-side, obtains the stable GitHub ID, and issues a signed session. Redirects to /hq. |
| GET /api/admin | Active administrators only. Includes complete editorial documents, account controls, moderation queue and log. Never cache or export as public game data. |

## Commands

POST /api/action requires an exact matching Origin, Content-Type `application/json`, X-Detective `1`, and the current session cookie. The client uses `request` in components/context.tsx. Requests have a 64,000-byte declared length limit with a second decoded text length check. The discriminated union in lib/models.ts rejects unknown top-level keys. All indexes start at zero.

| op | Other fields | Result |
| --- | --- | --- |
| start | id, daily boolean, timed boolean | A new shuffled round with key, brief, evidence, actions, hint, required clue count, stage, total and deadline in milliseconds or zero |
| resume | key, id, daily boolean | Returns the original shuffled untimed round for its owner only, without answers or a deadline extension. Expired, consumed or mismatched sessions return 409. Use advance for a pending stage. |
| submit | key, pins as integer array, action index, risk index | correct, why, proof texts, safe action, risk, won, XP delta and optionally an opaque continuation key in next |
| advance | key from next | Opens the next stage and starts its clock. A continuation is single-use. |
| study | id of lesson, choice index | correct and answer index. Correct answers mark progress. |
| save | id of lesson, on boolean | Toggle a bookmark. The guest UI stores it locally. |
| logout | none | Invalidate account sessions via version change and clear cookie |
| suggest | kind case or guide, category 0–18, channel chat/email/web/phone, theme pressure/impersonation/recovery/privacy | Members only. Stores a pending structured suggestion. |
| publish | table, value as an entire validated editorial record | Administrators only. Writes a draft, published or archived revision and refreshes derived records. |
| moderate | id, status pending/accepted/rejected/published | Administrators only. Tracks the decision without automatically publishing a submission. |
| access | id, active boolean | Administrators only. Changes non-admin account access and invalidates sessions. |

A browser-side practice request after initialization looks like this.

```ts
const round = await request<Round>({
  op: "start", id: "case-01", daily: false, timed: false
})
```

When the player submits, send the indexes from that specific shuffled round. Risk indexes 0, 1 and 2 mean low risk, needs verification and high risk respectively. Never send XP, solution keys or user IDs. The server consumes the session even on an incorrect decision. A new start is required after an expired, stale or already consumed round. Notes stay in component state.

## Failures

| HTTP status | Handling |
| --- | --- |
| 400 | Invalid command, malformed document, missing relationship or wrong daily assignment |
| 401 | Sign in to submit content |
| 403 | Origin/header mismatch, insufficient permission or locked mission |
| 404 | Unknown route or unpublished material |
| 409 | Session already used, expired, wrong owner, changed revision or day rollover |
| 413 | Reduce the request size |
| 429 | Wait for the next fixed minute |
| 503 | Check service configuration and database reachability |

The API applies a 100-request per minute bucket using a hashed Vercel forwarding value, plus 55 actions per actor. Outside Vercel the outer limit is process-wide or shared through the configured database. Set an appropriate trusted-proxy policy before using another host. A block in the app is separate from any Vercel Firewall limits.
