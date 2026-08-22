import { env } from "cloudflare:workers";
import { requireChatGPTUser } from "../chatgpt-auth";
import AdminPanel from "./AdminPanel";
export const dynamic="force-dynamic";
export default async function AdminPage(){const user=await requireChatGPTUser("/admin");const allowed=Boolean(env.ADMIN_EMAIL&&user.email.toLowerCase()===env.ADMIN_EMAIL.toLowerCase());return <main className="admin-shell"><section className="admin-panel"><header className="admin-head"><p>LOWFRAME STAFF CONTROL</p><h1>NEWS DESK</h1><p>Signed in as {user.displayName}</p></header><div className="admin-body">{!allowed?<><p className="admin-note danger">This account is signed in, but it is not authorized to publish LowFrame announcements.</p><a className="button secondary" href="/">RETURN TO NEWS</a></>:<><p className="admin-note">Only the LowFrame owner account can publish or remove posts. Signing in alone does not grant admin access.</p><AdminPanel/></>}</div></section></main>}
