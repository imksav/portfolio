import Link from "next/link";

const navItems = [
  { href: "/admin",          label: "Dashboard", icon: "▦" },
  { href: "/admin/projects", label: "Projects",  icon: "⬡" },
  { href: "/admin/skills",   label: "Skills",    icon: "◈" },
  { href: "/admin/blog",     label: "Blog",      icon: "◷" },
  { href: "/admin/resume",   label: "Resume",    icon: "⎙" },
  { href: "/admin/profile",  label: "Profile",   icon: "◉" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display:"flex", minHeight:"100vh", background:"var(--bg)", fontFamily:'"Space Grotesk",sans-serif' }}>
      {/* Sidebar */}
      <aside style={{ width:220, flexShrink:0, background:"var(--surface)",
        borderRight:"1px solid var(--border)", display:"flex", flexDirection:"column",
        position:"sticky", top:0, height:"100vh", overflowY:"auto" }}>
        <div style={{ padding:"1.5rem 1.25rem", borderBottom:"1px solid var(--border)" }}>
          <div style={{ fontFamily:'"IBM Plex Mono"', fontSize:"var(--text-xxs)",
            letterSpacing:"0.1em", textTransform:"uppercase",
            color:"var(--cyan)", marginBottom:"0.25rem" }}>Admin Panel</div>
          <div style={{ fontFamily:'"Fraunces",serif', fontSize:"var(--text-lg)",
            fontWeight:600, color:"var(--text)" }}>Keshav Bhandari</div>
        </div>

        <nav style={{ flex:1, padding:"1rem 0.75rem", display:"flex", flexDirection:"column", gap:"0.25rem" }}>
          {navItems.map(item => (
            <Link key={item.href} href={item.href} className="sidebar-link">
              <span style={{ color:"var(--cyan)", fontSize:"1rem" }}>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ padding:"1rem 1.25rem", borderTop:"1px solid var(--border)",
          display:"flex", flexDirection:"column", gap:"0.5rem" }}>
          <a href="/" target="_blank" className="sidebar-footer-link">↗ View public site</a>
          <Link href="/api/auth/signout" className="sidebar-footer-link sidebar-signout">Sign out</Link>
        </div>
      </aside>

      {/* Content */}
      <main className="admin-main" style={{ flex:1, padding:"2.5rem", overflow:"auto", minWidth:0 }}>
        {children}
      </main>
    </div>
  );
}
