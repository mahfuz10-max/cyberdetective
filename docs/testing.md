# Verification

Use a fresh PowerShell terminal at the repository root. These commands use the locked dependencies. The TypeScript suite uses Node's test runner via tsx. Do not export production database variables into a test shell.

```powershell
npm.cmd ci
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build
```

The tests cover schema validity, reference resolution, bilingual text pairs, all 49 investigation stages, exact clue sets, action and risk mismatches, timer expiry, single-use continuations, state tampering, award replay, anonymous data boundaries, unlocks, membership, achievements through scoring, lesson progress, moderation and throttling. The service suite uses process memory unless explicitly pointed at a loopback test database. It does not automatically load .env.local.

## Browser suite

Start a clean guest instance after the build. Use a separate checkout without .env.local for a deterministic smoke test, or set the guest values before building. The test opens fictional cases only.

```powershell
$env:APP_URL = "http://localhost:3000"
$env:MONGODB_URI = ""
$env:GITHUB_ID = ""
npm.cmd start
```

In a second PowerShell terminal at the repository root run

```powershell
npx.cmd playwright install chromium
$env:TEST_URL = "http://localhost:3000"
npm.cmd run test:e2e
```

Set CHROME_PATH to an installed Chromium executable instead if preferred. The suite exercises Ctrl+K, typo-tolerant search, Bengali search, Escape, guest play, replay, a conversation, multiple stages, timing, lesson feedback, saved progress, all nine lab controls, mobile menu taps, Bengali navigation, overflow checks, reduced motion, unauthorized access, CSRF and unknown score fields. If a rapid repeated run returns 429, wait for the next UTC minute.

## Optional local MongoDB suite

Start a dedicated disposable MongoDB instance on loopback. Use a fresh database name ending in _test. Only loopback URIs are accepted by the integration fixture. It writes test users, scores, content drafts and moderation records. Use no real account data. Example with the MongoDB community server installed and mongod on PATH, in one terminal

```powershell
$TestDir = Join-Path $env:TEMP ("cd-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $TestDir
mongod --dbpath $TestDir --port 27019 --bind_ip 127.0.0.1
```

In a new terminal run

```powershell
$env:MONGODB_URI = "mongodb://127.0.0.1:27019"
$env:MONGODB_DB = "cd_local_test"
npm.cmd run seed
npm.cmd test
$env:APP_URL = "http://localhost:3200"
$env:GITHUB_ID = "offline-fixture"
$env:GITHUB_SECRET = "offline-fixture"
$env:AUTH_SECRET = node -e "process.stdout.write(require('node:crypto').randomBytes(48).toString('hex'))"
$server = Start-Process node -ArgumentList @("node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","3200") -PassThru
try {
  Start-Sleep -Seconds 4
  npx.cmd tsx tests/accounts.ts
} finally {
  Stop-Process -Id $server.Id
}
```

The account suite issues signed local fixtures and checks the beginning of the OAuth redirect and rejection of a mismatched state. It never completes the GitHub exchange. It exercises bookmark persistence, administrator permissions, draft editing, a moderation decision and logout revocation. Close the test shells after use.

## Results from the implementation workspace

- Node 24, Next.js 16, Linux, Chromium and local MongoDB 8.0.17.
- TypeScript, ESLint and optimized production build passed.
- 13 tests passed in memory and the same 13 passed on local MongoDB. Seed and first-administrator CLI ran on local fixtures.
- Browser and account suites passed. The hero was also inspected at 1440 × 900 and 390 × 844. The automated Bengali sweep uses 375 × 812.
- A production server returned the home page and public catalog on a non-loopback address. The Cloud preview is guest-only.

## Before public release

Use real GitHub test accounts with a staging OAuth app and Atlas. Confirm callback success, password-free login, session expiry, role removal and access suspension. Compare rankings after a UTC week boundary. Confirm publish and rollback of a test draft. Check Bengali wrapping and meaning with a native-language reviewer. Test assistive technology, high zoom, iOS Safari, Android Chrome and Windows PowerShell. Check the Vercel hostname and cookie flags, rate limits under your traffic pattern, and Atlas network policy. None of these external or platform-specific checks is implied by the local pass.

A separate clean npm ci succeeded and npm audit --omit=dev reported zero known vulnerabilities at test time. npm warns about ESLint 9, which is retained for the installed React and JSX accessibility plugins' peer compatibility. It is a development dependency. Visual inspection included English and Bengali at 320 pixels wide. Simulating a 503 on initialization confirmed loading, failure and successful retry. This is a targeted check, not a WCAG conformance audit.

## Embedded Cloud preview

The launcher may supply CODEX_PREVIEW_HOST for a disposable, guest-only Cloud preview. Only that configuration permits embedding and uses a partitioned, Secure, HttpOnly guest cookie with SameSite=None. Ordinary deployments and builds with account, origin, Vercel or database configuration keep the no-framing policy. Never set this variable on a public server. The preview isolation regression test brings the in-memory suite to 14 tests.

## Guided play update
The memory suite now has 15 checks. The browser suite also checks restoring selected evidence and risk across navigation, discarding notes, comparing observations and filtering regional cases by difficulty. A certificate download can be tested with a completed guest path. Certificates only represent personal progress.
