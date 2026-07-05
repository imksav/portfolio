import { prisma } from "@/lib/prisma";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  return (
    <div>
      <p className="label" style={{ marginBottom: "0.75rem" }}>Portfolio</p>
      <h1 style={{ marginBottom: "0.75rem" }}>Projects</h1>
      <p style={{ marginBottom: "3rem", maxWidth: "50ch" }}>
        A selection of things I&apos;ve built — from data dashboards to full-stack apps.
      </p>
      <div className="projects-grid" style={{ display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
        {projects.map((p, i) => (
          <article key={p.id} className="glass glass-hover"
            style={{ borderRadius: "var(--radius-md)", overflow: "hidden",
              border: "1px solid var(--border)", display: "flex", flexDirection: "column",
              animationDelay: `${i * 0.06}s` }}>
            {p.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.imageUrl} alt={p.title}
                style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover",
                  borderBottom: "1px solid var(--border)" }} />
            ) : (
              <div style={{ aspectRatio: "16/9", background: "var(--surf-2)",
                borderBottom: "1px solid var(--border)", display: "flex",
                alignItems: "center", justifyContent: "center" }}>
                <svg width="44" height="44" viewBox="0 0 40 40" fill="none">
                  <rect x="4"  y="20" width="6" height="16" rx="1" fill="var(--cyan)"   opacity="0.6"/>
                  <rect x="13" y="12" width="6" height="24" rx="1" fill="var(--violet)" opacity="0.6"/>
                  <rect x="22" y="16" width="6" height="20" rx="1" fill="var(--green)"  opacity="0.6"/>
                  <rect x="31" y="8"  width="6" height="28" rx="1" fill="var(--cyan)"   opacity="0.35"/>
                </svg>
              </div>
            )}
            <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
              {p.featured && <span className="label" style={{ color: "var(--amber)", marginBottom: "0.4rem" }}>★ Featured</span>}
              <h2 style={{ fontSize: "var(--text-xl)", fontFamily: '"Fraunces",serif',
                marginBottom: "0.5rem" }}>{p.title}</h2>
              <p style={{ fontSize: "var(--text-sm)", flex: 1, marginBottom: "1rem" }}>{p.description}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "1.25rem" }}>
                {p.techStack.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
              <div style={{ display: "flex", gap: "1rem", borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
                {p.githubUrl && <a href={p.githubUrl} target="_blank" style={{ fontSize: "var(--text-sm)", color: "var(--cyan)", textDecoration: "none" }}>GitHub ↗</a>}
                {p.liveUrl   && <a href={p.liveUrl}   target="_blank" style={{ fontSize: "var(--text-sm)", color: "var(--violet)", textDecoration: "none" }}>Live ↗</a>}
              </div>
            </div>
          </article>
        ))}
        {projects.length === 0 && (
          <p style={{ color: "var(--text-soft)", gridColumn: "1/-1" }}>No projects added yet.</p>
        )}
      </div>
    </div>
  );
}
