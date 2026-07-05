import { prisma } from "@/lib/prisma";
import ResumeUploader from "./ResumeUploader";

export default async function AdminResumePage() {
  const resumes = await prisma.resume.findMany({ orderBy: { uploadedAt: "desc" } });
  return (
    <div>
      <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem", textTransform: "uppercase",
        letterSpacing: "0.08em", color: "var(--cyan)", marginBottom: "0.25rem" }}>Admin · Resume</p>
      <h1 style={{ fontFamily: '"Fraunces", serif', fontSize: "1.75rem",
        fontWeight: 600, color: "var(--text)", marginBottom: "2rem" }}>Resume</h1>

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 8, padding: "1.5rem", maxWidth: 480, marginBottom: "2rem" }}>
        <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
          textTransform: "uppercase", letterSpacing: "0.08em",
          color: "var(--text-soft)", marginBottom: "1rem" }}>Upload new PDF</p>
        <ResumeUploader />
      </div>

      <div>
        <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
          textTransform: "uppercase", letterSpacing: "0.08em",
          color: "var(--text-soft)", marginBottom: "1rem" }}>Upload history</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {resumes.map(r => (
            <div key={r.id} style={{ display: "flex", alignItems: "center",
              justifyContent: "space-between", gap: "1rem",
              background: "var(--surface)", border: "1px solid var(--border)",
              borderRadius: 6, padding: "0.875rem 1.25rem" }}>
              <a href={r.fileUrl} target="_blank"
                style={{ fontSize: "0.82rem", color: "var(--cyan)", textDecoration: "none",
                  fontFamily: '"IBM Plex Mono"', overflow: "hidden",
                  textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {r.fileUrl.split("/").pop()}
              </a>
              <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem", flexShrink: 0,
                color: r.active ? "var(--green)" : "var(--text-dim)",
                padding: "0.15rem 0.5rem", borderRadius: 3,
                background: r.active ? "rgba(16,185,129,0.1)" : "transparent",
                border: r.active ? "1px solid rgba(16,185,129,0.3)" : "none" }}>
                {r.active ? "Active" : new Date(r.uploadedAt).toLocaleDateString("en-GB")}
              </span>
            </div>
          ))}
          {resumes.length === 0 && (
            <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.8rem",
              color: "var(--text-dim)" }}>// no uploads yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
