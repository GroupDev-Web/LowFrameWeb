const SERVER = "play.mc-lowframe.org";
export async function GET() {
  try {
    const response = await fetch(`https://api.mcsrvstat.us/3/${SERVER}`, { headers: { "User-Agent": "LowFrameMC-Website/1.0" }, cf: { cacheTtl: 60, cacheEverything: true } } as RequestInit & { cf: { cacheTtl: number; cacheEverything: boolean } });
    if (!response.ok) throw new Error("Status unavailable");
    const data = await response.json();
    return Response.json({ online: Boolean(data.online), players: Number(data.players?.online ?? 0), maxPlayers: Number(data.players?.max ?? 0), version: data.version ?? null }, { headers: { "Cache-Control": "public, max-age=60" } });
  } catch { return Response.json({ online: false, players: 0, maxPlayers: 0, version: null }); }
}
