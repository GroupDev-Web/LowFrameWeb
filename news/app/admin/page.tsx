import { isAdmin } from "./auth";
import AdminPanel from "./AdminPanel";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const allowed = await isAdmin();
  return <main className="admin-shell"><section className="admin-panel"><header className="admin-head"><p>LOWFRAME STAFF CONTROL</p><h1>NEWS DESK</h1><p>{allowed ? "Owner access enabled" : "Sign in to manage announcements"}</p></header><div className="admin-body"><AdminPanel authenticated={allowed}/></div></section></main>;
}
