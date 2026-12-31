# CyberDetective

**Every Click Leaves a Clue.** An English and Bengali investigation game for learning everyday digital safety. The messages, sites, wallets, organizations and logs in cases are fictional. There are no live targets or credential inputs.

## Run on Windows 11

Install Node.js 24 LTS, Git and VS Code. In a new PowerShell terminal, open the folder containing this README. For example, after extracting the archive into your home folder, run

```powershell
Set-Location "$HOME\cyberdetective"
code .
node --version
npm.cmd ci
Copy-Item .env.example .env.local
npm.cmd run dev
```

Copy the example only on first setup. Open [localhost](http://localhost:3000). Use **Start Investigating**, open the case file, select evidence, choose a risk and a response, then submit. Ctrl+K opens search. The language switch changes the whole interface. Stop the server with Ctrl+C.

The default single-process guest build requires no credentials. Guest records, lesson marks and bookmarks are local to that browser. Notes are transient. Progress does not transfer to a signed-in account. Server restarts invalidate open practice rounds in memory. Use Atlas plus a stable secret for serverless hosting. Sign-in, community submissions, ranking, administrator access and the last two XP-gated files require the configured account setup.

## Configure accounts and deploy

Follow [Windows, Atlas, GitHub and Vercel setup](docs/deployment.md) for exact PowerShell commands, callback URLs, database initialization and first administrator creation. [Architecture](docs/architecture.md), [API](docs/api.md), [testing](docs/testing.md), [contributing](CONTRIBUTING.md) and [progress](PROGRESS.md) cover the other workflows.

## Contents

- 42 challenges across six modes, including seven investigations with two stages and a rotating daily assignment.
- 21 short lessons in seven paths, 19 expandable scam guides, nine interactive labs and eight reference links.
- An original procedural horizon, locally bundled fonts, responsive navigation, Bengali and English search, and a keyboard-accessible investigation desk.
- Next.js App Router and Route Handlers, React, TypeScript, Tailwind CSS, Framer Motion, Lucide, Zod, the MongoDB native driver, GitHub OAuth with PKCE, and signed sessions using jose.

The content is an educational starter set. The library is open-ended. An independent safety and Bengali editorial review is recommended before a public rollout. The server controls answers and awards, but a public source distribution necessarily includes its seed answer keys. Use privately authored cases for competitive events.

## Commands

| Command | Purpose |
| --- | --- |
| npm.cmd run dev | Local development |
| npm.cmd run seed | Validate fixtures, initialize indexes and insert missing content |
| npm.cmd run admin -- 123456 | Promote the existing account with that numeric GitHub ID |
| npm.cmd run typecheck | TypeScript |
| npm.cmd run lint | ESLint |
| npm.cmd test | Isolated unit and service tests |
| npm.cmd run build | Optimized production build |
| npm.cmd start | Serve an existing production build |
| npm.cmd run test:e2e | Playwright browser checks against a running local guest instance |

The repository uses the [MIT license](LICENSE). Dependencies retain their own licenses. The horizon can be regenerated with `node scripts/horizon.mjs`.
