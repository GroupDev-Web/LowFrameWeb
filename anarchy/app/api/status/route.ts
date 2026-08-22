const SERVER = "play.mc-lowframe.org";

export async function GET() {
  try {
    const response = await fetch(`https://api.mcsrvstat.us/3/${SERVER}`, {
      headers: { "User-Agent": "LowFrame-Anarchy-Website/1.0" },
      cf: { cacheTtl: 60, cacheEverything: true },
    } as RequestInit & { cf: { cacheTtl: number; cacheEverything: boolean } });

    if (!response.ok) throw new Error(`Status API returned ${response.status}`);
    const data = await response.json();

    return Response.json({
      online: Boolean(data.online),
      players: Number(data.players?.online ?? 0),
      maxPlayers: Number(data.players?.max ?? 0),
      version: data.version ?? null,
      motd: data.motd?.clean?.join(" ") ?? null,
      icon: data.icon ?? null,
      hostname: data.hostname ?? SERVER,
      updatedAt: Date.now(),
    }, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=240" } });
  } catch {
    return Response.json({ online: false, unavailable: true, players: 0, maxPlayers: 0, version: null, motd: null, icon: null, hostname: SERVER, updatedAt: Date.now() }, { status: 200 });
  }
}
