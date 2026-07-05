"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  function set(k: string) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 4,
    padding: "0.7rem 1rem",
    color: "var(--text)",
    fontSize: "0.875rem",
    fontFamily: '"Space Grotesk", sans-serif',
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  if (status === "sent") {
    return (
      <div className="glass" style={{
        borderRadius: 8, padding: "2.5rem", textAlign: "center",
        border: "1px solid rgba(16,185,129,0.3)",
        animation: "fadeUp 0.4s ease forwards",
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: "50%",
          background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 1rem", fontSize: "1.5rem",
        }}>✓</div>
        <h3 style={{ fontFamily: '"Fraunces", serif', fontSize: "1.2rem",
          fontWeight: 600, color: "var(--text)", marginBottom: "0.5rem" }}>
          Message sent!
        </h3>
        <p style={{ color: "var(--text-soft)", fontSize: "0.875rem", marginBottom: "1.5rem" }}>
          Thanks for reaching out — I&apos;ll get back to you soon.
        </p>
        <button onClick={() => setStatus("idle")} className="admin-btn-ghost"
          style={{ cursor: "pointer" }}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass"
      style={{ borderRadius: 8, padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {[
          { key: "name",  label: "Your name",  placeholder: "Keshav", type: "text" },
          { key: "email", label: "Email address", placeholder: "you@email.com", type: "email" },
        ].map(({ key, label, placeholder, type }) => (
          <div key={key}>
            <label className="label" style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.62rem" }}>
              {label}
            </label>
            <input
              type={type}
              value={(form as Record<string, string>)[key]}
              onChange={set(key)}
              placeholder={placeholder}
              required
              style={inputStyle}
              onFocus={e => {
                e.target.style.borderColor = "var(--cyan)";
                e.target.style.boxShadow   = "0 0 0 3px rgba(0,212,255,0.1)";
              }}
              onBlur={e => {
                e.target.style.borderColor = "var(--border)";
                e.target.style.boxShadow   = "none";
              }}
            />
          </div>
        ))}
      </div>

      <div>
        <label className="label" style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.62rem" }}>
          Subject
        </label>
        <input
          type="text"
          value={form.subject}
          onChange={set("subject")}
          placeholder="What's this about?"
          style={inputStyle}
          onFocus={e => { e.target.style.borderColor = "var(--cyan)"; e.target.style.boxShadow = "0 0 0 3px rgba(0,212,255,0.1)"; }}
          onBlur={e => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; }}
        />
      </div>

      <div>
        <label className="label" style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.62rem" }}>
          Message
        </label>
        <textarea
          value={form.message}
          onChange={set("message")}
          placeholder="Tell me about the opportunity, project, or question you have…"
          required
          rows={5}
          style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
          onFocus={e => { e.target.style.borderColor = "var(--cyan)"; e.target.style.boxShadow = "0 0 0 3px rgba(0,212,255,0.1)"; }}
          onBlur={e => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; }}
        />
      </div>

      {status === "error" && (
        <div style={{
          background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
          borderRadius: 6, padding: "0.75rem 1rem",
          fontSize: "0.82rem", color: "#ef4444", fontFamily: '"IBM Plex Mono"',
        }}>
          Failed to send — check your SMTP settings in .env or try again.
        </div>
      )}

      <button type="submit" disabled={status === "sending"}
        className="btn-primary"
        style={{ alignSelf: "flex-start", display: "inline-flex",
          alignItems: "center", gap: "0.5rem", cursor: "pointer", border: "none" }}>
        {status === "sending" ? (
          <>
            <span style={{ display: "inline-block", width: 12, height: 12,
              border: "2px solid rgba(6,13,28,0.3)", borderTopColor: "var(--bg)",
              borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
            Sending…
          </>
        ) : "Send Message →"}
      </button>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </form>
  );
}
