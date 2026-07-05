"use client";
import { useEffect, useState } from "react";

const ROLES = ["Data Analyst","Python Developer","Power BI Engineer","SQL Specialist","Full-Stack Developer"];

type StatItem = { value: number; label: string; color: string };

export default function HeroAnimated({ stats }: { stats: StatItem[] }) {
  const [roleIdx, setRoleIdx]     = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting]   = useState(false);
  const [counters, setCounters]   = useState(stats.map(() => 0));

  useEffect(() => {
    const target = ROLES[roleIdx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < target.length) {
      t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === target.length) {
      t = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else { setDeleting(false); setRoleIdx(i => (i + 1) % ROLES.length); }
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIdx]);

  useEffect(() => {
    stats.forEach((s, i) => {
      let v = 0;
      const step = Math.ceil(s.value / 40);
      const timer = setInterval(() => {
        v = Math.min(v + step, s.value);
        setCounters(c => { const n = [...c]; n[i] = v; return n; });
        if (v >= s.value) clearInterval(timer);
      }, 30);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ marginBottom: "1.75rem" }}>
      <p className="label" style={{ marginBottom: "0.75rem" }}>
        MSc Computer Science · University of Wolverhampton
      </p>

      <h1 style={{ marginBottom: "1.25rem" }}>
        Hi, I&apos;m Keshav —<br />
        <span style={{ color: "var(--cyan)" }}>{displayed}</span>
        <span className="animate-blink" style={{ color: "var(--cyan)" }}>|</span>
      </h1>

      {/* Stat counters */}
      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)",
        gap: "1px", background: "var(--border)", border: "1px solid var(--border)",
        borderRadius: "var(--radius-md)", overflow: "hidden", marginBottom: "1.5rem" }}>
        {stats.map((s, i) => (
          <div key={s.label} style={{ background: "var(--surface)", padding: "1.1rem 0.75rem", textAlign: "center" }}>
            <div style={{ fontFamily: '"Fraunces",serif', fontSize: "var(--text-2xl)",
              fontWeight: 700, color: s.color, lineHeight: 1 }}>{counters[i]}+</div>
            <div className="label" style={{ marginTop: "0.3rem", color: "var(--text-soft)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Animated sparkline */}
      <div className="glass" style={{ borderRadius: "var(--radius-md)", padding: "1.1rem", marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <span className="label">skills.growth · 2020–2025</span>
          <div style={{ display: "flex", gap: "1rem" }}>
            {[["var(--cyan)","Technical"],["var(--violet)","Analytical"]].map(([c,l]) => (
              <span key={l} style={{ display:"flex", alignItems:"center", gap:"0.35rem",
                fontFamily:'"IBM Plex Mono"', fontSize:"var(--text-xxs)", color:"var(--text-soft)" }}>
                <span style={{ width:18, height:2, background:c, borderRadius:1, display:"block" }}/>
                {l}
              </span>
            ))}
          </div>
        </div>
        <svg viewBox="0 0 290 90" style={{ width:"100%", height:70, display:"block" }}>
          <defs>
            <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.22"/>
              <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0"/>
            </linearGradient>
          </defs>
          {[20,50,80].map(y => <line key={y} x1="0" y1={y} x2="290" y2={y} stroke="rgba(0,212,255,0.05)" strokeWidth="1"/>)}
          <polygon points={`0,90 0,78 40,70 80,74 120,55 160,62 200,38 240,48 290,90`} fill="url(#cg)"/>
          <polyline points="0,78 40,70 80,74 120,55 160,62 200,38 240,48 290,20"
            fill="none" stroke="var(--cyan)" strokeWidth="2" className="animate-draw-line"/>
          <polyline points="0,82 40,80 80,68 120,72 160,50 200,58 240,35 290,30"
            fill="none" stroke="var(--violet)" strokeWidth="1.5" opacity="0.65" className="animate-draw-line"/>
          <circle cx="290" cy="20" r="3.5" fill="var(--cyan)" className="animate-pulse-glow"/>
        </svg>
      </div>
    </div>
  );
}
