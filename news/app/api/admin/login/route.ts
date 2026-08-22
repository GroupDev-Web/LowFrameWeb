import { timingSafeEqual } from "node:crypto";
import { setAdminCookie } from "../../../admin/auth";

export async function POST(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return Response.json({ error: "Admin access has not been configured." }, { status: 503 });
  const body = await request.json().catch(() => ({}));
  const actual = typeof body.password === "string" ? body.password : "";
  const valid = actual.length === expected.length && timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
  if (!valid) return Response.json({ error: "Incorrect password." }, { status: 401 });
  await setAdminCookie(expected);
  return Response.json({ ok: true });
}
