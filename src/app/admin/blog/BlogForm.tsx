"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";

type BlogFormProps = {
  initial?: { id?: string; title?: string; slug?: string; excerpt?: string | null;
    content?: string; coverImage?: string | null; status?: "DRAFT" | "PUBLISHED"; };
};
function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
}

export default function BlogForm({ initial }: BlogFormProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: initial?.title ?? "", slug: initial?.slug ?? "",
    excerpt: initial?.excerpt ?? "", content: initial?.content ?? "",
    coverImage: initial?.coverImage ?? "", status: initial?.status ?? "DRAFT",
  });
  const [tab, setTab]     = useState<"write"|"preview">("write");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true);
    const url    = initial?.id ? `/api/blog/${initial.id}` : "/api/blog";
    const method = initial?.id ? "PUT" : "POST";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false); router.push("/admin/blog"); router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem", maxWidth: 760 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label style={{ display: "block", fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
            textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "0.4rem" }}>
            Title
          </label>
          <input className="admin-input" value={form.title} required placeholder="Post title"
            onChange={e => setForm({ ...form, title: e.target.value, slug: form.slug || slugify(e.target.value) })} />
        </div>
        <div>
          <label style={{ display: "block", fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
            textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "0.4rem" }}>
            Slug
          </label>
          <input className="admin-input" value={form.slug} required placeholder="post-url-slug"
            onChange={e => setForm({ ...form, slug: slugify(e.target.value) })} />
        </div>
      </div>

      <div>
        <label style={{ display: "block", fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
          textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "0.4rem" }}>
          Excerpt
        </label>
        <input className="admin-input" value={form.excerpt} placeholder="Short summary…"
          onChange={e => setForm({ ...form, excerpt: e.target.value })} />
      </div>

      {/* Tabs: write / preview */}
      <div>
        <div style={{ display: "flex", gap: "0", marginBottom: "0",
          borderBottom: "1px solid var(--border)" }}>
          {(["write", "preview"] as const).map(t => (
            <button key={t} type="button" onClick={() => setTab(t)}
              style={{ padding: "0.5rem 1.25rem", background: "none", border: "none",
                borderBottom: tab === t ? "2px solid var(--cyan)" : "2px solid transparent",
                cursor: "pointer", fontFamily: '"IBM Plex Mono"', fontSize: "0.72rem",
                letterSpacing: "0.06em", textTransform: "capitalize",
                color: tab === t ? "var(--cyan)" : "var(--text-dim)",
                transition: "color 0.2s", marginBottom: "-1px" }}>
              {t}
            </button>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.75rem", paddingBottom: "0.5rem" }}>
            <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem", color: "var(--text-soft)" }}>
              Status:
            </span>
            <select value={form.status}
              onChange={e => setForm({ ...form, status: e.target.value as "DRAFT" | "PUBLISHED" })}
              style={{ background: "var(--surf-2)", border: "1px solid var(--border)",
                borderRadius: 4, padding: "0.25rem 0.6rem", color: "var(--text)",
                fontSize: "0.8rem", fontFamily: '"IBM Plex Mono"', outline: "none",
                cursor: "pointer" }}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
          </div>
        </div>

        {tab === "write" ? (
          <textarea className="admin-input" rows={16} value={form.content} required
            placeholder="Write in Markdown…"
            onChange={e => setForm({ ...form, content: e.target.value })}
            style={{ borderRadius: "0 0 4px 4px", borderTop: "none",
              fontFamily: '"IBM Plex Mono"', fontSize: "0.82rem",
              lineHeight: 1.7, resize: "vertical" }} />
        ) : (
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)",
            borderTop: "none", borderRadius: "0 0 4px 4px",
            padding: "1.5rem", minHeight: 300, color: "var(--text-soft)", lineHeight: 1.8 }}>
            {form.content
              ? <ReactMarkdown>{form.content}</ReactMarkdown>
              : <span style={{ fontFamily: '"IBM Plex Mono"', color: "var(--text-dim)", fontSize: "0.8rem" }}>
                  // start writing to see preview
                </span>}
          </div>
        )}
      </div>

      <button type="submit" className="admin-btn" disabled={saving} style={{ alignSelf: "flex-start" }}>
        {saving ? "Saving…" : initial?.id ? "Update Post" : "Create Post"}
      </button>
    </form>
  );
}
