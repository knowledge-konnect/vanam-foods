import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/site";
import type { Session } from "@supabase/supabase-js";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, UserRound } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

export const Route = createFileRoute("/account")({
  head: () => pageHead("Account", "Sign in to or create your VANAM account.", { noindex: true }),
  component: Account,
});
type AuthMode = "login" | "signup";

function Account() {
  const [session, setSession] = useState<Session | null>(null);
  const [mode, setMode] = useState<AuthMode>("login");
  const [ready, setReady] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    let unsubscribe = () => {};
    void (async () => {
      try {
        const { data, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;
        if (!mounted) return;
        setSession(data.session);
        const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
          if (mounted) setSession(nextSession);
        });
        unsubscribe = () => listener.subscription.unsubscribe();
      } catch {
        if (mounted) setConfigured(false);
      } finally {
        if (mounted) setReady(true);
      }
    })();
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    try {
      if (mode === "login") {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        setMessage("You’re signed in.");
      } else {
        const { data, error: authError } = await supabase.auth.signUp({ email, password });
        if (authError) throw authError;
        setMessage(
          data.session
            ? "Your account is ready."
            : "Check your email to confirm your account, then sign in.",
        );
      }
    } catch (authError) {
      setError(
        authError instanceof Error
          ? authError.message
          : "Unable to complete sign-in. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setError("");
    const { error: authError } = await supabase.auth.signOut();
    if (authError) setError(authError.message);
  }

  if (!ready) {
    return (
      <section className="content-page account-page">
        <p className="eyebrow">VANAM ACCOUNT</p>
        <h1>Loading your account…</h1>
      </section>
    );
  }

  return (
    <section className="content-page account-page">
      <p className="eyebrow">VANAM — ARAKU NATURALS</p>
      <h1>
        {session ? "My account" : mode === "login" ? "Welcome back" : "Create an account"}
        <span className="title-period">.</span>
      </h1>
      {session ? (
        <div className="account-panel">
          <UserRound size={28} strokeWidth={1.4} />
          <p>
            Signed in as <strong>{session.user.email}</strong>
          </p>
          <div className="account-links">
            <Link to="/account/orders">
              My orders <ArrowRight size={15} />
            </Link>
            <Link to="/track-order">
              Track an order <ArrowRight size={15} />
            </Link>
          </div>
          <button
            className="text-link account-signout"
            type="button"
            onClick={() => void signOut()}
          >
            Sign out
          </button>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </div>
      ) : (
        <div className="account-panel">
          {!configured ? (
            <p className="sample-note" role="status">
              Customer sign-in isn’t available right now. Please check back soon.
            </p>
          ) : (
            <>
              <div className="account-mode" aria-label="Account access">
                <button
                  type="button"
                  className={mode === "login" ? "selected" : ""}
                  onClick={() => {
                    setMode("login");
                    setMessage("");
                    setError("");
                  }}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={mode === "signup" ? "selected" : ""}
                  onClick={() => {
                    setMode("signup");
                    setMessage("");
                    setError("");
                  }}
                >
                  Sign up
                </button>
              </div>
              <form className="checkout-form" onSubmit={(event) => void submit(event)}>
                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  Password
                  <input
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    placeholder="At least 8 characters"
                  />
                </label>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                {message && (
                  <p className="sample-note" role="status">
                    {message}
                  </p>
                )}
                <button className="button button-dark" type="submit" disabled={busy}>
                  {busy ? "Please wait…" : mode === "login" ? "Login" : "Create account"}
                  <ArrowRight size={16} />
                </button>
              </form>
              <p className="sample-note account-disclaimer">
                Your orders will appear here once online ordering opens.
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
}
