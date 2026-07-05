import { prisma } from "@/lib/prisma";

export default async function ResumePage() {
  const resume = await prisma.resume.findFirst({ where: { active: true } });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
      <div>
        <p className="label" style={{ marginBottom: "0.75rem" }}>Career</p>
        <h1 style={{ marginBottom: "1.5rem" }}>Resume</h1>
        {resume ? (
          <a href={resume.fileUrl} target="_blank" className="btn-primary">Download PDF ↓</a>
        ) : (
          <div className="glass" style={{ borderRadius: "var(--radius-md)", padding: "2rem",
            border: "1px dashed var(--border)", maxWidth: "36rem" }}>
            <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xs)",
              color: "var(--text-dim)", marginBottom: "0.5rem" }}>// resume.pdf not uploaded yet</p>
            <p style={{ fontSize: "var(--text-sm)" }}>Upload via the admin panel → Resume.</p>
          </div>
        )}
      </div>

      <div className="resume-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "1rem", maxWidth: "56rem" }}>
        {[
          { label: "Education", items: [
            "MSc Computer Science · University of Wolverhampton · 2024–2025",
            "BSc Computer Science (Hons) · Sunway International Business School, Nepal · 2019–2023",
          ]},
          { label: "Certifications", items: [
            "Power BI Job Simulation — PwC Switzerland (Forage)",
            "Data Visualization with Python — Great Learning",
            "Foundations: Data, Data, Everywhere — Coursera",
            "AWS Educate: Cloud Computing 101",
            "Flutter Development Bootcamp — Dart",
          ]},
        ].map(({ label, items }) => (
          <div key={label} className="glass" style={{ borderRadius: "var(--radius-md)", padding: "1.5rem" }}>
            <p className="label" style={{ marginBottom: "1rem" }}>{label}</p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {items.map((item, i) => (
                <li key={i} style={{ display: "flex", gap: "0.5rem",
                  fontSize: "var(--text-sm)", color: "var(--text-soft)", lineHeight: 1.55 }}>
                  <span style={{ color: "var(--cyan)", flexShrink: 0 }}>›</span>{item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
