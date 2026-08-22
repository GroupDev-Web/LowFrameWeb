import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { isAdmin } from "../../admin/auth";

type Announcement = { id: number; title: string; body: string; section: string; pinned: boolean; author: string; createdAt: string };
const file = process.env.ANNOUNCEMENTS_FILE || resolve(process.cwd(), "data", "announcements.json");
const publicHeaders = { "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" };

async function readAnnouncements(): Promise<Announcement[]> {
  try { return JSON.parse(await readFile(file, "utf8")) as Announcement[]; }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return []; throw error; }
}

async function saveAnnouncements(rows: Announcement[]) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(rows, null, 2) + "\n", "utf8");
}

export async function GET() {
  try {
    const rows = await readAnnouncements();
    rows.sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.id - a.id);
    return Response.json({ announcements: rows.slice(0, 100) }, { headers: publicHeaders });
  } catch { return Response.json({ error: "Announcements are unavailable." }, { status: 500, headers: publicHeaders }); }
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Owner access required." }, { status: 403 });
  const data = await request.json() as { title?: string; body?: string; section?: string; pinned?: boolean };
  const title = data.title?.trim(), body = data.body?.trim();
  if (!title || !body) return Response.json({ error: "Title and message are required." }, { status: 400 });
  const rows = await readAnnouncements();
  const post: Announcement = { id: rows.reduce((largest, row) => Math.max(largest, row.id), 0) + 1, title: title.slice(0, 140), body: body.slice(0, 10000), section: data.section?.slice(0, 40) || "Network", pinned: Boolean(data.pinned), author: "LowFrame Staff", createdAt: new Date().toISOString() };
  rows.push(post);
  await saveAnnouncements(rows);
  return Response.json({ announcement: post }, { status: 201 });
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Owner access required." }, { status: 403 });
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id < 1) return Response.json({ error: "Invalid announcement." }, { status: 400 });
  await saveAnnouncements((await readAnnouncements()).filter(row => row.id !== id));
  return Response.json({ ok: true });
}
