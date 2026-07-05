"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import FileUploader from "@/components/FileUploader";

type InitialData = {
  id?: string; title?: string; description?: string; techStack?: string[];
  githubUrl?: string | null; liveUrl?: string | null; imageUrl?: string | null; featured?: boolean;
};

export default function ProjectForm({ initial }: { initial?: InitialData }) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    techStack: initial?.techStack?.join(", ") ?? "",
    githubUrl: initial?.githubUrl ?? "",
    liveUrl: initial?.liveUrl ?? "",
    imageUrl: initial?.imageUrl ?? "",
    featured: initial?.featured ?? false,
  });
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true);
    const payload = { ...form, techStack: form.techStack.split(",").map(t => t.trim()).filter(Boolean) };
    const url    = initial?.id ? `/api/projects/${initial.id}` : "/api/projects";
    const method = initial?.id ? "PUT" : "POST";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSaving(false); router.push("/admin/projects"); router.refresh();
  }

  const inputStyle = { width: "100%", background: "var(--surface)", border: "1px solid var(--border)",
    borderRadius: 4, padding: "0.6rem 0.875rem", color: "var(--text)", fontSize: "0.875rem",
    fontFamily: '"Space Grotesk", sans-serif', outline: "none" };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 560, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {[
        { label: "Title", key: "title", placeholder: "e.g. Customer Churn Predictor", required: true },
        { label: "GitHub URL", key: "githubUrl", placeholder: "https://github.com/…" },
        { label: "Live URL",   key: "liveUrl",   placeholder: "https://…" },
      ].map(({ label, key, placeholder, required }) => (
        <div key={key}>
          <label style={{ display: "block", fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
            textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "0.4rem" }}>
            {label}
          </label>
          <input className="admin-input" value={(form as Record<string, unknown>)[key] as string}
            placeholder={placeholder} required={required}
            onChange={e => setForm({ ...form, [key]: e.target.value })} />
        </div>
      ))}

      <div>
        <label style={{ display: "block", fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
          textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "0.4rem" }}>
          Description
        </label>
        <textarea className="admin-input" rows={4} value={form.description} required
          placeholder="Short description of the project…"
          onChange={e => setForm({ ...form, description: e.target.value })}
          style={{ resize: "vertical" }} />
      </div>

      <div>
        <label style={{ display: "block", fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
          textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "0.4rem" }}>
          Tech Stack (comma-separated)
        </label>
        <input className="admin-input" value={form.techStack} placeholder="Python, Pandas, Power BI"
          onChange={e => setForm({ ...form, techStack: e.target.value })} />
      </div>

      <div>
        <label style={{ display: "block", fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
          textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "0.4rem" }}>
          Image URL
        </label>
        <input className="admin-input" value={form.imageUrl} placeholder="Paste URL or upload below"
          onChange={e => setForm({ ...form, imageUrl: e.target.value })} style={{ marginBottom: "0.5rem" }} />
        <FileUploader label="Upload image" accept="image/*"
          onUploaded={url => setForm({ ...form, imageUrl: url })} />
        {form.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={form.imageUrl} alt="preview"
            style={{ marginTop: "0.5rem", height: 80, borderRadius: 4, border: "1px solid var(--border)" }} />
        )}
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: "0.6rem",
        fontSize: "0.85rem", color: "var(--text-soft)", cursor: "pointer" }}>
        <input type="checkbox" checked={form.featured}
          onChange={e => setForm({ ...form, featured: e.target.checked })}
          style={{ accentColor: "var(--cyan)", width: 16, height: 16 }} />
        Mark as Featured (shows on homepage)
      </label>

      <button type="submit" className="admin-btn" disabled={saving}
        style={{ alignSelf: "flex-start" }}>
        {saving ? "Saving…" : initial?.id ? "Update Project" : "Create Project"}
      </button>
    </form>
  );
}
