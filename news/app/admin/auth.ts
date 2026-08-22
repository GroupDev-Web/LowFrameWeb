import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "lowframe_admin";

function signature(password: string) {
  return createHmac("sha256", password).update("lowframe-news-admin-v1").digest("hex");
}

export async function isAdmin() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const actual = (await cookies()).get(COOKIE)?.value;
  if (!actual) return false;
  const expected = signature(password);
  return actual.length === expected.length && timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
}

export async function setAdminCookie(password: string) {
  (await cookies()).set(COOKIE, signature(password), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/news",
    maxAge: 60 * 60 * 12,
  });
}
