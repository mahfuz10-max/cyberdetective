// Only the dedicated, credential-free Cloud guest preview can be embedded.
// This value comes from the server launcher, never a request header.
export function guestPreviewOrigin() {
  const host = process.env.CODEX_PREVIEW_HOST;
  if (
    !host ||
    !/^[a-z0-9]+--\d+--preview\.chatgpt\.site$/.test(host) ||
    process.env.VERCEL ||
    process.env.APP_URL ||
    process.env.MONGODB_URI ||
    process.env.AUTH_SECRET ||
    process.env.GITHUB_ID ||
    process.env.GITHUB_SECRET
  )
    return undefined;
  return "https://" + host;
}
