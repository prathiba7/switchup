// A Server Component: this fetch runs on the Next.js server, not in the browser.
export async function ApiStatus() {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000/api';
  let state: 'online' | 'offline' = 'offline';
  try {
    // Free hosting sleeps when idle; don't let a slow wake-up hang the page.
    const res = await fetch(`${apiUrl}/health`, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    state = res.ok ? 'online' : 'offline';
  } catch {
    state = 'offline';
  }
  const online = state === 'online';
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
      <span className={`h-2 w-2 rounded-full ${online ? 'bg-success' : 'bg-destructive'}`} aria-hidden />
      API {online ? 'connected' : 'offline (it may be waking up — refresh in a minute)'}
    </span>
  );
}