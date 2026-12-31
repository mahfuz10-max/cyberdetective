# Configuration and deployment

## Windows 11 development

Use the VS Code PowerShell terminal in the extracted cyberdetective directory. If tools are missing, install with Windows Package Manager, then restart VS Code.

```powershell
winget install --id OpenJS.NodeJS.LTS --exact
winget install --id Git.Git --exact
winget install --id Microsoft.VisualStudioCode --exact
```

This build was tested with Node 24. Use Node 24 LTS for parity. Do not overwrite an existing environment file.

```powershell
node --version
git --version
npm.cmd ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
code .env.local
```

Leave the optional variables empty for a local guest-only run. The scripts read .env.local and respect pre-existing process environment variables. Never paste a secret into a commit, screenshot, issue or client component.

## MongoDB Atlas

1. Open [Atlas](https://cloud.mongodb.com/). Create a project and cluster near your users and planned Vercel function region. Name the development database `cyberdetective_dev`.
2. Under Database Access, create a database user with readWrite on just that database. Use a separate production user and database. Save the generated password in a password manager.
3. Under Network Access, allow your current development public IP. For production use approved static outbound addresses, Vercel Secure Compute or private connectivity supported by your plan. Do not assume arbitrary dynamic function egress can reach an IP-restricted cluster.
4. In Connect → Drivers choose Node.js. Copy the SRV connection string. Replace placeholders with the database username and percent-encoded password. Preserve Atlas query options. Put this string in MONGODB_URI and set MONGODB_DB to cyberdetective_dev.
5. Generate a separate session signing secret locally. This command copies it to the clipboard.

```powershell
node -e "process.stdout.write(require('node:crypto').randomBytes(48).toString('base64url'))" | Set-Clipboard
```

Paste it as AUTH_SECRET. Keep a different stable secret per deployment. Rotating it signs everyone out. Clear the clipboard after use.

```powershell
Set-Clipboard -Value " "
npm.cmd run seed
```

Expected starter counts are 42 missions, 21 lessons, 19 scam entries, 7 reviewed rotation entries, 3 achievements and 8 resources. Missing editorial records are inserted. Existing editorial records are preserved. Derived evidence, case, challenge, path and category records are rebuilt. Run first on a disposable database. Back up production before reseeding. The server uses the database catalog exclusively once a URI is set.

## GitHub authentication and administrator

1. In GitHub **Settings → Developer settings → OAuth Apps**, create an OAuth App for local development. Use homepage `http://localhost:3000` and callback `http://localhost:3000/api/auth/callback/github`.
2. In .env.local put the Client ID in GITHUB_ID and the generated Client Secret in GITHUB_SECRET. Set APP_URL to `http://localhost:3000` without trailing slash. All six environment variables in .env.example should now be filled. The client secret stays on the server.
3. Start or restart the server. Use the exact localhost hostname above. Open Detective HQ and sign in with your own GitHub account once. The server stores a numeric subject prefixed with gh- and displays a pseudonym. The app never requests your GitHub password.
4. In another terminal in the project folder, retrieve your numeric ID from the public GitHub user endpoint and check it against your own profile. Only promote the account you control.

```powershell
npm.cmd run dev
```

In the second terminal run

```powershell
$Login = Read-Host "Your GitHub username"
$Me = Invoke-RestMethod "https://api.github.com/users/$Login"
$Me | Select-Object login,id,html_url
npm.cmd run admin -- $Me.id
```

Sign in again after promotion. The CLI increments the session version. Go to `/admin` through HQ. Normal users cannot grant roles. Administrators can suspend regular accounts. Use a trusted database operator for role removal and increment the account version at the same time.

## Publish on GitHub

Create an empty GitHub repository without generated files. Review the MIT license, contribution guide and current changes. The original development checkout already has a main branch. An extracted source archive needs Git initialization.

```powershell
if (!(Test-Path .git)) { git init -b main }
git check-ignore .env.local
git status --short
git add -- .
git diff --cached --name-only
```

Confirm no environment files except .env.example, credentials, test databases or personal information are staged. If changes are staged, commit them. Add origin only if there is no existing remote.

```powershell
git diff --cached --quiet
if ($LASTEXITCODE -eq 1) { git commit -m "Build CyberDetective" }
git remote -v
$Repo = Read-Host "Empty GitHub repository HTTPS URL"
git remote add origin $Repo
git push -u origin main
```

## Vercel

1. In Vercel choose **Add New → Project**, import that repository, and choose the directory containing package.json. Select Next.js, Node 24, install with `npm ci`, build with `npm run build`, and keep the default output directory. Choose a Node function region close to Atlas. The app cannot be deployed as a static export.
2. Assign the production hostname. Create a separate production GitHub OAuth App with that exact HTTPS origin and `/api/auth/callback/github` appended to its callback. For example, use `https://your-domain.example/api/auth/callback/github` with the actual deployed domain substituted.
3. Configure Production environment variables APP_URL, AUTH_SECRET, GITHUB_ID, GITHUB_SECRET, MONGODB_URI and MONGODB_DB. Use the canonical HTTPS origin with no path as APP_URL. Configure Vercel redirects for alternate domains. Avoid sharing production credentials or data with previews. Use a stable staging hostname with its own app, database and secret for authenticated previews.
4. Seed from a trusted terminal. Point only that terminal at the production database using a secure prompt. Inspect the database name before running. Do not run seed or promotion in the build.

```powershell
$DbSecret = Read-Host "Production Atlas URI" -AsSecureString
$env:MONGODB_URI = [System.Net.NetworkCredential]::new("", $DbSecret).Password
$env:MONGODB_DB = "cyberdetective_prod"
npm.cmd run seed
```

5. Deploy or redeploy after environment changes. Sign into the production site once. Verify your numeric GitHub ID again, then use the same production terminal.

```powershell
npm.cmd run admin -- $Me.id
Remove-Item Env:MONGODB_URI
Remove-Item Env:MONGODB_DB
Remove-Variable DbSecret
```

6. Confirm that a fresh browser can start a guest round, finish it across separate requests, and reload HQ. Test account sign-in, logout, denied anonymous administration, a draft edit, one daily award, Bengali search, CSP and cookies. Follow [testing](testing.md). Check function errors and Atlas connection counts. A 503 often indicates missing seed/configuration, unreachable Atlas or a failed provider. A 403 on writes often means the browser origin differs from APP_URL.

## Official setup references

[Next.js installation](https://nextjs.org/docs/app/getting-started/installation) · [Content Security Policy](https://nextjs.org/docs/app/guides/content-security-policy) · [Tailwind with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) · [MongoClient](https://www.mongodb.com/docs/drivers/node/current/connect/mongoclient/) · [GitHub OAuth flow](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps) · [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)
