import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
  const [projects, skills, posts, categories, resumes] = await Promise.all([
    prisma.project.count(), prisma.skill.count(),
    prisma.blogPost.count(), prisma.skillCategory.count(), prisma.resume.count(),
  ]);
  const published = await prisma.blogPost.count({ where: { status: "PUBLISHED" } });
  const drafts    = await prisma.blogPost.count({ where: { status: "DRAFT" } });

  const cards = [
    { label:"Projects",        value:projects,  color:"var(--cyan)",   border:"rgba(0,212,255,0.2)",  href:"/admin/projects", note:"in portfolio" },
    { label:"Skills",          value:skills,    color:"var(--violet)", border:"rgba(124,58,237,0.2)", href:"/admin/skills",   note:`across ${categories} categories` },
    { label:"Published Posts", value:published, color:"var(--green)",  border:"rgba(16,185,129,0.2)", href:"/admin/blog",     note:`${drafts} drafts` },
    { label:"Resume uploads",  value:resumes,   color:"var(--amber)",  border:"rgba(245,158,11,0.2)", href:"/admin/resume",   note:"1 active" },
  ];
  const bars = [
    { label:"Projects", value:projects, max:10, color:"var(--cyan)"   },
    { label:"Skills",   value:skills,   max:30, color:"var(--violet)" },
    { label:"Published",value:published,max:20, color:"var(--green)"  },
    { label:"Drafts",   value:drafts,   max:20, color:"var(--amber)"  },
  ];
  const quick = [
    { label:"+ New Project",   href:"/admin/projects/new" },
    { label:"+ New Blog Post", href:"/admin/blog/new"     },
    { label:"Edit Profile",    href:"/admin/profile"      },
    { label:"Upload Resume",   href:"/admin/resume"       },
  ];

  return (
    <div>
      <p style={{ fontFamily:'"IBM Plex Mono"', fontSize:"var(--text-xxs)", letterSpacing:"0.1em",
        textTransform:"uppercase", color:"var(--cyan)", marginBottom:"0.35rem" }}>Admin · Dashboard</p>
      <h1 style={{ fontFamily:'"Fraunces",serif', fontSize:"var(--text-2xl)", fontWeight:600,
        color:"var(--text)", marginBottom:"2rem" }}>Overview</h1>

      {/* Stat cards */}
      <div className="admin-stats-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"1rem", marginBottom:"1.5rem" }}>
        {cards.map(s => (
          <Link key={s.label} href={s.href} className="admin-stat-card"
            style={{ background:"var(--surface)", border:`1px solid ${s.border}`,
              borderRadius:"var(--radius-md)", padding:"1.5rem" }}>
            <div style={{ fontFamily:'"Fraunces",serif', fontSize:"var(--text-3xl)",
              fontWeight:700, color:s.color, lineHeight:1, marginBottom:"0.35rem" }}>{s.value}</div>
            <div style={{ fontSize:"var(--text-sm)", fontWeight:500, color:"var(--text)", marginBottom:"0.2rem" }}>{s.label}</div>
            <div style={{ fontFamily:'"IBM Plex Mono"', fontSize:"var(--text-xxs)", color:"var(--text-dim)" }}>{s.note}</div>
          </Link>
        ))}
      </div>

      {/* Bar chart */}
      <div style={{ background:"var(--surface)", border:"1px solid var(--border)",
        borderRadius:"var(--radius-md)", padding:"1.5rem", marginBottom:"1.5rem" }}>
        <p style={{ fontFamily:'"IBM Plex Mono"', fontSize:"var(--text-xxs)", letterSpacing:"0.08em",
          textTransform:"uppercase", color:"var(--text-soft)", marginBottom:"1.25rem" }}>content.inventory</p>
        <div style={{ display:"flex", alignItems:"flex-end", gap:"1.5rem", height:90 }}>
          {bars.map(({ label, value, max, color }) => (
            <div key={label} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"0.35rem" }}>
              <span style={{ fontFamily:'"IBM Plex Mono"', fontSize:"var(--text-xs)", color }}>{value}</span>
              <div style={{ width:30, height:64, background:"var(--surf-2)",
                borderRadius:"3px 3px 0 0", display:"flex", alignItems:"flex-end", overflow:"hidden" }}>
                <div style={{ width:"100%", borderRadius:"3px 3px 0 0",
                  height:`${Math.max(6,(value/max)*100)}%`,
                  background:`linear-gradient(to top,${color},${color}88)`,
                  boxShadow:`0 0 8px ${color}55` }} />
              </div>
              <span style={{ fontFamily:'"IBM Plex Mono"', fontSize:"var(--text-xxs)", color:"var(--text-dim)" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ background:"var(--surface)", border:"1px solid var(--border)",
        borderRadius:"var(--radius-md)", padding:"1.5rem" }}>
        <p style={{ fontFamily:'"IBM Plex Mono"', fontSize:"var(--text-xxs)", letterSpacing:"0.08em",
          textTransform:"uppercase", color:"var(--text-soft)", marginBottom:"1rem" }}>Quick actions</p>
        <div style={{ display:"flex", gap:"0.75rem", flexWrap:"wrap" }}>
          {quick.map(a => (
            <Link key={a.label} href={a.href} className="admin-btn" style={{ textDecoration:"none" }}>{a.label}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}
