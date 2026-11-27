"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next") || "/dashboard";
  const nextPath =
    nextParam.startsWith("/") && !nextParam.startsWith("//")
      ? nextParam
      : "/dashboard";
  const callbackError = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(
    callbackError ? "Authentication failed. Please try signing in again." : null,
  );

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }
      router.push(nextPath);
      router.refresh();
    } catch (err) {
      setError(err.message || "Could not sign in.");
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <Link className="nav-logo" href="/" style={{ marginBottom: 24 }}>
        <div className="nav-logo-mark">N</div>
        <span className="nav-logo-name" style={{ color: "var(--forest)" }}>
          ChopWise
        </span>
      </Link>
      <h1 className="auth-title">Welcome back</h1>
      <p className="auth-sub">Sign in to access your ChopWise dashboard.</p>

      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="input"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className="input"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        {error && <div className="error" style={{ marginBottom: 14 }}>{error}</div>}

        <button
          className="btn btn-primary"
          type="submit"
          disabled={loading}
          style={{ width: "100%", marginTop: 4 }}
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="auth-footer">
        Don&apos;t have an account?{" "}
        <Link href="/sign-up">Create one</Link>
      </p>
    </div>
  );
}

export default function SignInPage() {
  return (
    <div className="auth-wrap">
      <Suspense fallback={<div className="auth-card">Loading…</div>}>
        <SignInForm />
      </Suspense>
    </div>
  );
}
