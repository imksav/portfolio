"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await signIn("credentials", { email, password, redirect: false });
    setLoading(false);
    if (res?.error) setError("Invalid email or password");
    else { router.push("/admin"); router.refresh(); }
  }

  return (
    <div style={{
      minHeight: "100vh", background: "var(--bg)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: '"Space Grotesk", sans-serif',
    }}>
      {/* Grid bg */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: "linear-gradient(rgba(0,212,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.035) 1px, transparent 1px)",
        backgroundSize: "60px 60px" }} />

      <div className="glass" style={{ position: "relative", zIndex: 1,
        width: "100%", maxWidth: 380, margin: "0 1.5rem",
        borderRadius: 12, padding: "2.5rem" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.65rem",
            letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--cyan)",
            marginBottom: "0.5rem" }}>
            Admin Access
          </div>
          <h1 style={{ fontFamily: '"Fraunces", serif', fontSize: "1.5rem",
            fontWeight: 600, color: "var(--text)" }}>
            Keshav Bhandari
          </h1>
        </div>

        {error && (
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: 6, padding: "0.75rem 1rem", marginBottom: "1.25rem",
            fontSize: "0.82rem", color: "#ef4444" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
              letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-soft)",
              marginBottom: "0.4rem" }}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="admin-input" placeholder="your@email.com" required />
          </div>
          <div>
            <label style={{ display: "block", fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
              letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-soft)",
              marginBottom: "0.4rem" }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="admin-input" placeholder="••••••••" required />
          </div>
          <button type="submit" className="admin-btn" disabled={loading}
            style={{ width: "100%", marginTop: "0.5rem", padding: "0.75rem" }}>
            {loading ? "Authenticating…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
