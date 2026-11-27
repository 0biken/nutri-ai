import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import Dashboard from "./Dashboard";
import SignOutButton from "./SignOutButton";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  const name =
    user.user_metadata?.full_name ||
    user.email?.split("@")[0] ||
    "there";

  return (
    <div className="dash-shell">
      <nav className="landing-nav scrolled" style={{ position: "sticky", background: "#fff", borderBottom: "1px solid rgba(13,31,15,0.08)" }}>
        <Link className="nav-logo" href="/">
          <div className="nav-logo-mark">N</div>
          <span className="nav-logo-name" style={{ color: "var(--forest)" }}>ChopWise</span>
        </Link>
        <div className="nav-right">
          <Link href="/" style={{ fontSize: 14, color: "var(--muted)", textDecoration: "none" }}>← Landing</Link>
          <SignOutButton />
        </div>
      </nav>

      <div className="dash-wrap">
        <h1 style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em" }}>Welcome, {name}.</h1>
        <p style={{ color: "var(--muted)", marginTop: 8 }}>
          Try the four ChopWise features below. They use Gemini + the Nigerian food stub data.
        </p>
        <Dashboard defaultName={name} />
      </div>
    </div>
  );
}
