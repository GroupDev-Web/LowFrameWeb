import { desc, eq } from "drizzle-orm";
import { env } from "cloudflare:workers";
import { getDb } from "../../../db";
import { announcements } from "../../../db/schema";
import { getChatGPTUser } from "../../chatgpt-auth";

const publicHeaders = { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=30" };
const authorized = (email?: string | null) => Boolean(email && env.ADMIN_EMAIL && email.toLowerCase() === env.ADMIN_EMAIL.toLowerCase());

export async function GET() {
  try {
    const rows = await getDb().select().from(announcements).orderBy(desc(announcements.pinned), desc(announcements.createdAt), desc(announcements.id)).limit(100);
    return Response.json({ announcements: rows }, { headers: publicHeaders });
  } catch { return Response.json({ error: "Announcements are unavailable." }, { status: 500, headers: publicHeaders }); }
}

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!authorized(user?.email)) return Response.json({ error: "Owner access required." }, { status: 403 });
  const data = await request.json() as { title?: string; body?: string; section?: string; pinned?: boolean };
  const title = data.title?.trim(), body = data.body?.trim();
  if (!title || !body) return Response.json({ error: "Title and message are required." }, { status: 400 });
  const [post] = await getDb().insert(announcements).values({ title: title.slice(0,140), body: body.slice(0,10000), section: data.section?.slice(0,40) || "Network", pinned: Boolean(data.pinned), author: "LowFrame Staff" }).returning();
  return Response.json({ announcement: post }, { status: 201 });
}

export async function DELETE(request: Request) {
  const user = await getChatGPTUser();
  if (!authorized(user?.email)) return Response.json({ error: "Owner access required." }, { status: 403 });
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id < 1) return Response.json({ error: "Invalid announcement." }, { status: 400 });
  await getDb().delete(announcements).where(eq(announcements.id, id));
  return Response.json({ ok: true });
}
