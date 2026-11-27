"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignOutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      className="btn"
      onClick={handleSignOut}
      disabled={loading}
      style={{ padding: "7px 14px", fontSize: 13 }}
    >
      {loading ? "Signing out…" : "Sign out"}
    </button>
  );
}
