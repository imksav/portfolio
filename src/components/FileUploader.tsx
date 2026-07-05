"use client";
import { useState } from "react";

type Props = { onUploaded: (url: string) => void; accept?: string; label?: string; };

export default function FileUploader({ onUploaded, accept, label }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError]         = useState("");
  const [success, setSuccess]     = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true); setError(""); setSuccess(false);
    try {
      const sigRes = await fetch("/api/upload-signature");
      const sig    = await sigRes.json();
      const fd     = new FormData();
      fd.append("file", file);
      fd.append("timestamp", sig.timestamp);
      fd.append("signature", sig.signature);
      fd.append("api_key", sig.apiKey);
      const res  = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/auto/upload`, { method: "POST", body: fd });
      const data = await res.json();
      if (data.secure_url) { onUploaded(data.secure_url); setSuccess(true); }
      else setError("Upload failed — try again");
    } catch { setError("Upload failed — check Cloudinary env vars"); }
    finally { setUploading(false); }
  }

  return (
    <div>
      {label && <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
        textTransform: "uppercase", letterSpacing: "0.08em",
        color: "var(--text-soft)", marginBottom: "0.4rem" }}>{label}</p>}
      <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem",
        cursor: "pointer", padding: "0.45rem 0.875rem",
        background: "var(--surf-2)", border: "1px solid var(--border)", borderRadius: 4,
        fontSize: "0.8rem", color: "var(--text-soft)",
        transition: "border-color 0.2s" }}>
        <input type="file" accept={accept} onChange={handleFile}
          style={{ display: "none" }} disabled={uploading} />
        {uploading ? "Uploading…" : "Choose file"}
      </label>
      {success && <span style={{ marginLeft: "0.75rem", fontSize: "0.75rem",
        color: "var(--green)", fontFamily: '"IBM Plex Mono"' }}>✓ Uploaded</span>}
      {error && <p style={{ marginTop: "0.35rem", fontSize: "0.75rem", color: "#ef4444",
        fontFamily: '"IBM Plex Mono"' }}>{error}</p>}
    </div>
  );
}
