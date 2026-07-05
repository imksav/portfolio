import { prisma } from "@/lib/prisma";

export default async function AboutPage() {
  const profile = await prisma.profile.findFirst();
  const exps    = await prisma.experience.findMany({ orderBy: { order: "asc" } });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
      <section>
        <p className="label" style={{ marginBottom: "0.75rem" }}>About</p>
        <h1 style={{ marginBottom: "1.5rem" }}>Background &amp; approach</h1>
        <p style={{ maxWidth: "62ch" }}>
          {profile?.bio ?? "Bio not set yet — add it via the admin panel."}
        </p>
      </section>

      <section>
        <p className="label" style={{ marginBottom: "2rem" }}>Experience</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {exps.map((exp, i) => (
            <div key={exp.id} className="glass hover-lift timeline-grid"
              style={{ display: "grid", gridTemplateColumns: "170px 1fr",
                borderRadius: "var(--radius-md)", overflow: "hidden",
                border: "1px solid var(--border)", animationDelay: `${i * 0.08}s` }}>
              {/* Date */}
              <div className="timeline-date" style={{ background: "var(--surf-2)",
                padding: "1.5rem 1.25rem", borderRight: "1px solid var(--border)" }}>
                <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xxs)",
                  color: "var(--cyan)", lineHeight: 1.7, display: "block" }}>
                  {new Date(exp.startDate).toLocaleDateString("en-GB", { month:"short", year:"numeric" })}
                  {" – "}
                  {exp.endDate
                    ? new Date(exp.endDate).toLocaleDateString("en-GB", { month:"short", year:"numeric" })
                    : <span style={{ color:"var(--green)" }}>Present</span>}
                </span>
              </div>
              {/* Content */}
              <div style={{ padding: "1.5rem" }}>
                <h3 style={{ fontSize: "var(--text-lg)", fontFamily: '"Fraunces",serif',
                  marginBottom: "0.2rem" }}>{exp.role}</h3>
                <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xs)",
                  color: "var(--violet)", display: "block", marginBottom: "0.85rem" }}>
                  {exp.organization}
                </span>
                <ul style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {exp.bullets.map((b, j) => (
                    <li key={j} style={{ display: "flex", gap: "0.6rem",
                      fontSize: "var(--text-sm)", color: "var(--text-soft)", lineHeight: 1.65 }}>
                      <span style={{ color: "var(--cyan)", flexShrink: 0 }}>›</span>{b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          {exps.length === 0 && (
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-dim)" }}>
              No experience added yet — add it via the admin panel.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
