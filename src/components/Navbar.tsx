"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_AUTHOR, SITE_TAGLINE } from "@/lib/config";

const NAV_LINKS = [
  { href: "/about",    label: "About"    },
  { href: "/projects", label: "Projects" },
  { href: "/skills",   label: "Skills"   },
  { href: "/blog",     label: "Blog"     },
  { href: "/resume",   label: "Resume"   },
  { href: "/contact",  label: "Contact"  },
];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(6,13,28,0.9)",
        backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(0,212,255,0.1)",
      }}>
        <nav style={{ maxWidth: "74rem", margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "1rem 2rem" }}>

          <Link href="/" style={{ textDecoration: "none" }} onClick={() => setOpen(false)}>
            <span style={{ fontFamily: '"Fraunces",serif', fontSize: "var(--text-lg)",
              fontWeight: 600, color: "var(--text)", display: "block", lineHeight: 1.2 }}>
              {SITE_AUTHOR}
            </span>
            <span className="label" style={{ color: "var(--text-soft)" }}>{SITE_TAGLINE}</span>
          </Link>

          {/* Desktop links */}
          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
            {NAV_LINKS.map((l) => {
              const active = path === l.href;
              return (
                <Link key={l.href} href={l.href} className="nav-link-item"
                  style={{ color: active ? "var(--cyan)" : undefined, fontWeight: active ? 600 : 400 }}>
                  {l.label}
                  {active && (
                    <span style={{ position: "absolute", bottom: -4, left: 0, right: 0,
                      height: 2, background: "var(--cyan)", borderRadius: 2,
                      boxShadow: "0 0 8px var(--cyan)" }} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Hamburger */}
          <button className="mobile-menu-btn"
            onClick={() => setOpen(!open)}
            style={{ display: "none", background: "none", border: "none",
              cursor: "pointer", flexDirection: "column", gap: 5, padding: 4 }}
            aria-label="Toggle menu">
            {[0, 1, 2].map((i) => (
              <span key={i} style={{
                display: "block", width: 22, height: 2, borderRadius: 1,
                background: open && i === 1 ? "transparent" : "var(--cyan)",
                transition: "transform 0.2s, opacity 0.2s",
                transform: open
                  ? i === 0 ? "translateY(7px) rotate(45deg)"
                  : i === 2 ? "translateY(-7px) rotate(-45deg)" : "none"
                  : "none",
              }} />
            ))}
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      {open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 40,
          background: "rgba(6,13,28,0.97)", backdropFilter: "blur(16px)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: "2rem" }}>
          {NAV_LINKS.map((l, i) => {
            const active = path === l.href;
            return (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
                fontFamily: '"Fraunces",serif', fontSize: "var(--text-3xl)",
                fontWeight: 500, color: active ? "var(--cyan)" : "var(--text)",
                textDecoration: "none",
                animation: `fadeUp 0.3s ease ${i * 0.05}s both`,
              }}>{l.label}</Link>
            );
          })}
          <button onClick={() => setOpen(false)} style={{ marginTop: "1rem",
            background: "none", border: "none", cursor: "pointer",
            color: "var(--text-soft)", fontSize: "var(--text-sm)" }}>
            ✕ Close
          </button>
        </div>
      )}
    </>
  );
}
