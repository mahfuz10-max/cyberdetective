# Architecture

## Request flow

1. The App Router resolves the optional path segments and server language cookie. The hero renders using the local WebP and font assets. The client loads the relevant feature bundle on demand. A same-origin request loads the profile and public catalog. Dynamic responses are not shared across visitors.
2. The route handler applies request limits, validates Origin and command shape, and resolves the current identity. lib/service.ts enforces access and scoring. The UI never receives the full editorial document during play.
3. lib/catalog.ts selects published material and projects public fields. The guest-only server uses bundled fixtures and an ephemeral store. With MONGODB_URI set, data comes from MongoDB. Run the seed script first. A serverless deployment must use the shared database and a stable AUTH_SECRET.
4. The MongoClient is reused across warm requests with a pool limit of eight per instance. No background process or durable filesystem is required. UTC calendar logic selects daily cases without a cron job. Static bundles are fingerprinted by Next.js and horizon.webp has its own cache header.

## Game state

The server creates a random opaque ID and shuffles choices and evidence with the corresponding answer mapping. A round expires after an hour or at UTC day rollover. A timed stage allows 120 seconds. Submission consumes the owner's session atomically. A separate continuation preserves cumulative correctness and waits for the player to request the next stage. All clues, risk and decision must match on every stage for a reward. Errors return educational feedback and permit a replay. Conversation branches reveal different follow-up messages, with the final action and evidence graded.

A member receives the configured mission XP once, or mission XP plus 25 for a daily win, with one daily slot per UTC date. Separate daily and regular runs can both earn XP. A failed attempt can become a win. A won record cannot be paid again. Leaderboards aggregate winning records for active accounts in the current Monday-based UTC week and all time. XP determines level every 100 points and rank every 300, capped at Chief inspector. Assessment history drives practice recommendations. Guest data is excluded from server awards, unlock checks and rankings.

## Storage model

All write paths use Zod domain models. The driver supplies createdAt and updatedAt, a unique string id and a matching primary key. Relationships are explicit IDs. The initialization script adds indexes for the fields present in each model, including owner, mission, date, status, topic and lesson. Session and limit records have TTL indexes. Authorization still checks timestamps before MongoDB cleanup. The MongoDB deployment does not require a separate ODM or triggers.

| Collections | Role |
| --- | --- |
| Users, UserProfiles | GitHub subject, public pseudonym, privilege, status, session version and language at sign-in |
| Missions | Canonical bilingual content, XP, unlock threshold and embedded stages |
| CaseFiles, Challenges, EvidenceItems | Derived case and stage records refreshed at seed or publication |
| GameSessions, ChallengeAttempts | Short-lived owner-bound rounds, continuation state and signed-in submission history |
| LearningPaths, Lessons, LessonProgress | Derived path list, ordered lessons and per-account completions |
| ScamCategories, ScamEntries | Derived category index and curated guides |
| Achievements, UserAchievements | Published thresholds and earned membership |
| DailyChallenges, LeaderboardRecords | Reviewed schedule and unique score slots |
| Bookmarks, Contributions | Saved lesson IDs and structured member proposals |
| ResourceLinks, ModerationLogs, SiteSettings | Official links, administrative activity and the contributions switch |
| Limits | Hashed, expiring rate counters |

Embedded mission stages are authoritative. Derived collections support inspection and rebuilding. Publication, projections, achievements and logs use separate writes. If the database becomes unavailable mid-operation, inspect the canonical record, rerun seeding for projections and reconcile logs. This implementation does not promise multi-collection transactionality. The admin index and catalog are designed for the starter scale. Paginate them before large-scale ingestion.

## Security and privacy

The GitHub OAuth flow uses a signed, ten-minute state and verifier cookie, a server-side code exchange and a pseudonym derived from the numeric account ID. The access token is transient. Membership is rechecked on authenticated requests. Signed sessions use separate audiences, HTTP-only cookies, SameSite=Lax, Secure for HTTPS, a one-day guest or seven-day member lifetime, and account version revocation. Logout invalidates other sessions for the account too. An invalid session falls back to guest privileges.

CSP uses a per-request script nonce, restricts sources and disables embedding. Inline styling is permitted for animation. Development enables the compiler’s required script evaluation and socket connections. React renders content as text. Editorial resource URLs must be HTTPS. Synthetic evidence is never fetched or executed. The password exercises accept only fixed choices, the encryption diagram is conceptual, and the risk exercise is an educational heuristic. Contributions are fixed-choice combinations without private messages or uploads. The notes field is local to the current investigation and must only be used with fictional material.

Public source code includes seed answers. Rotating or shuffling is not an anti-cheat guarantee. Never use this starter as an exam proctor or a real incident reporting system.

## Guided play
The browser keeps temporary round references, choice indexes, tab and board state in cd:cases:v1. A private note stays in component memory. Untimed rounds expire after one hour or at midnight UTC, whichever comes first. Server restarts also clear in-memory preview rounds. The server rechecks ownership, date and revision before returning public evidence. After feedback, the checkpoint points to the next stage. Timed rounds cannot be resumed.

Difficulty and duration are estimates by case format. The Bangladesh filter groups existing synthetic training cases by relevance. Path certificates are personal PNG learning records generated locally, including for guests. They cannot verify identity or certify qualifications.
