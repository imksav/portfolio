import { prisma } from "@/lib/prisma";
import Link from "next/link";
import HeroAnimated from "@/components/HeroAnimated";
import { SOCIAL_LINKS, SITE_EMAIL } from "@/lib/config";

export default async function HomePage() {
  const profile = await prisma.profile.findFirst();
  const [projectCount, skillCount] = await Promise.all([
    prisma.project.count(), prisma.skill.count(),
  ]);

  const stats = [
    { value: projectCount || 2, label: "Projects",         color: "var(--cyan)"   },
    { value: skillCount   || 20, label: "Skills",          color: "var(--violet)" },
    { value: 4,                  label: "Years Experience", color: "var(--green)"  },
    { value: 8,                  label: "Certifications",   color: "var(--amber)"  },
  ];

  const featured    = await prisma.project.findMany({ where: { featured: true }, take: 3, orderBy: { order: "asc" } });
  const all         = await prisma.project.findMany({ take: 3, orderBy: { order: "asc" } });
  const projects    = featured.length > 0 ? featured : all;
  const heroLinks   = SOCIAL_LINKS.filter(l => l.showInHero);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "5rem" }}>

      {/* Hero */}
      <section className="hero-grid"
        style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "4rem", alignItems: "start" }}>
        <div>
          <HeroAnimated stats={stats} />
          <p style={{ maxWidth: "52ch", marginBottom: "2rem" }}>
            {profile?.bio?.slice(0, 240) ??
              "Results-driven Data Analyst with a strong background in computer science, turning complex data into actionable insights through Power BI, SQL, and Python."}
            {(profile?.bio?.length ?? 0) > 240 ? "…" : ""}
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/projects" className="btn-primary">View Projects</Link>
            <Link href="/resume"   className="btn-outline">Download Resume</Link>
          </div>
        </div>

        {/* Right panel — hidden on tablet via CSS */}
        <div className="hero-right" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="glass" style={{ borderRadius: "var(--radius-md)", padding: "1.1rem 1.4rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%",
                background: "var(--green)", boxShadow: "0 0 6px var(--green)", display: "inline-block" }} />
              <span className="label" style={{ color: "var(--green)" }}>Open to work · UK</span>
            </div>
            <p style={{ fontSize: "var(--text-sm)" }}>
              Graduate Route (PSW) — eligible to work full-time immediately.
            </p>
          </div>

          {[
            ["Education",  "MSc CS, Univ. of Wolverhampton · BSc CS (Hons), Sunway Nepal", false],
            ["Targeting",  "Data Analyst · ML Engineer · Data Scientist", false],
            ["Core tools", "Python · SQL · Power BI · Tableau · Pandas · React", true],
          ].map(([label, value, mono]) => (
            <div key={label as string} className="glass"
              style={{ borderRadius: "var(--radius-md)", padding: "1.1rem 1.4rem" }}>
              <p className="label" style={{ marginBottom: "0.35rem" }}>{label as string}</p>
              <p style={{ fontSize: "var(--text-sm)",
                fontFamily: mono ? '"IBM Plex Mono"' : "inherit",
                color: mono ? "var(--cyan)" : "var(--text-soft)" }}>{value as string}</p>
            </div>
          ))}

          {/* Social links from config — easy to extend */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {heroLinks.map(l => (
              <a key={l.label} href={l.href} target="_blank" className="btn-outline"
                style={{ flex: 1, textAlign: "center",
                  padding: "0.55rem 0.5rem", fontSize: "var(--text-xs)",
                  minWidth: "60px" }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      {projects.length > 0 && (
        <section>
          <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "baseline", marginBottom: "1.5rem", flexWrap: "wrap", gap: "0.5rem" }}>
            <div>
              <p className="label" style={{ marginBottom: "0.3rem" }}>Portfolio</p>
              <h2 style={{ fontSize: "var(--text-2xl)" }}>Featured Projects</h2>
            </div>
            <Link href="/projects" style={{ fontSize: "var(--text-sm)",
              color: "var(--cyan)", textDecoration: "none" }}>All projects →</Link>
          </div>
          <div className="projects-grid" style={{ display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
            {projects.map((p) => (
              <div key={p.id} className="glass glass-hover"
                style={{ borderRadius: "var(--radius-md)", padding: "1.5rem",
                  border: "1px solid var(--border)" }}>
                <h3 style={{ fontSize: "var(--text-lg)", fontFamily: '"Fraunces",serif',
                  marginBottom: "0.5rem" }}>{p.title}</h3>
                <p style={{ fontSize: "var(--text-sm)", marginBottom: "1rem" }}>{p.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "1rem" }}>
                  {p.techStack.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <div style={{ display: "flex", gap: "1rem" }}>
                  {p.githubUrl && <a href={p.githubUrl} target="_blank"
                    style={{ fontSize: "var(--text-sm)", color: "var(--cyan)", textDecoration: "none" }}>
                    GitHub ↗</a>}
                  {p.liveUrl && <a href={p.liveUrl} target="_blank"
                    style={{ fontSize: "var(--text-sm)", color: "var(--violet)", textDecoration: "none" }}>
                    Live ↗</a>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
