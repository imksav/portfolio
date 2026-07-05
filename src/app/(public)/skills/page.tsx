import { prisma } from "@/lib/prisma";

// Colors cycle for categories — add more if needed
const PALETTE = [
  { chip: "",                  bar: "var(--cyan)",   text: "var(--cyan)"   },
  { chip: "skill-chip-violet", bar: "var(--violet)", text: "var(--violet)" },
  { chip: "skill-chip-green",  bar: "var(--green)",  text: "var(--green)"  },
  { chip: "skill-chip-amber",  bar: "var(--amber)",  text: "var(--amber)"  },
  { chip: "skill-chip-violet", bar: "#06b6d4",       text: "#06b6d4"       },
  { chip: "skill-chip-green",  bar: "#ec4899",       text: "#ec4899"       },
];

export default async function SkillsPage() {
  const categories = await prisma.skillCategory.findMany({
    include: { skills: true },
    orderBy: { order: "asc" },
  });
  const total = categories.reduce((s, c) => s + c.skills.length, 0);

  return (
    <div>
      <p className="label" style={{ marginBottom: "0.75rem" }}>Technical profile</p>
      <h1 style={{ marginBottom: "0.5rem" }}>Skills &amp; Tools</h1>
      <p style={{ marginBottom: "3rem" }}>
        <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xl)",
          color: "var(--cyan)", fontWeight: 700 }}>{total}</span>
        {" "}tools and technologies across {categories.length} domains
      </p>

      {/* ── Visual bar chart ── */}
      <div className="glass" style={{ borderRadius: "var(--radius-md)", padding: "2rem", marginBottom: "2.5rem" }}>
        <p className="label" style={{ marginBottom: "1.5rem" }}>Distribution by category</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
          {categories.map((cat, i) => {
            const colors = PALETTE[i % PALETTE.length];
            const pct    = total > 0 ? Math.round((cat.skills.length / total) * 100) : 0;
            const count  = cat.skills.length;
            return (
              <div key={cat.id}>
                {/* Label row */}
                <div style={{ display: "flex", justifyContent: "space-between",
                  alignItems: "baseline", marginBottom: "0.4rem" }}>
                  <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xs)",
                    color: "var(--text-soft)" }}>{cat.name}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xxs)",
                      color: "var(--text-dim)" }}>{count} skills</span>
                    <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xs)",
                      color: colors.text, fontWeight: 600, minWidth: "2.5rem", textAlign: "right" }}>
                      {pct}%
                    </span>
                  </div>
                </div>
                {/* Bar */}
                <div style={{ height: 10, background: "var(--surf-3)",
                  borderRadius: 6, overflow: "hidden", position: "relative" }}>
                  <div style={{
                    position: "absolute", left: 0, top: 0, bottom: 0,
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${colors.bar}, ${colors.bar}bb)`,
                    boxShadow: `0 0 12px ${colors.bar}55`,
                    borderRadius: 6,
                    transition: "width 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
                  }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mini legend */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem",
          marginTop: "1.75rem", paddingTop: "1.25rem", borderTop: "1px solid var(--border)" }}>
          {categories.map((cat, i) => {
            const colors = PALETTE[i % PALETTE.length];
            return (
              <div key={cat.id} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <span style={{ width: 10, height: 10, borderRadius: 2,
                  background: colors.bar, boxShadow: `0 0 6px ${colors.bar}66`,
                  display: "inline-block", flexShrink: 0 }} />
                <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xxs)",
                  color: "var(--text-soft)" }}>{cat.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Skill chips per category ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {categories.map((cat, i) => {
          const colors = PALETTE[i % PALETTE.length];
          return (
            <div key={cat.id} className="glass"
              style={{ borderRadius: "var(--radius-md)", overflow: "hidden" }}>
              {/* Category header */}
              <div style={{ padding: "0.9rem 1.5rem",
                borderBottom: "1px solid var(--border)", background: "var(--surf-2)",
                display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ width: 8, height: 8, borderRadius: 2,
                  background: colors.bar, boxShadow: `0 0 6px ${colors.bar}`,
                  display: "inline-block", flexShrink: 0 }} />
                <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xxs)",
                  textTransform: "uppercase", letterSpacing: "0.08em",
                  color: "var(--text-soft)", flex: 1 }}>{cat.name}</span>
                <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xxs)",
                  color: colors.text, background: `${colors.bar}18`,
                  border: `1px solid ${colors.bar}44`,
                  padding: "0.1rem 0.5rem", borderRadius: 3 }}>
                  {cat.skills.length}
                </span>
              </div>
              {/* Chips */}
              <div style={{ padding: "1.25rem 1.5rem",
                display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {cat.skills.map((s) => (
                  <span key={s.id} className={`skill-chip ${colors.chip}`}>{s.name}</span>
                ))}
              </div>
            </div>
          );
        })}
        {categories.length === 0 && (
          <div className="glass" style={{ borderRadius: "var(--radius-md)", padding: "3rem",
            textAlign: "center", border: "1px dashed var(--border)" }}>
            <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xs)",
              color: "var(--text-dim)", marginBottom: "0.4rem" }}>// no skills yet</p>
            <p style={{ fontSize: "var(--text-sm)" }}>Add categories and skills via the admin panel.</p>
          </div>
        )}
      </div>
    </div>
  );
}
