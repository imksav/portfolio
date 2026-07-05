import { SITE_AUTHOR, SOCIAL_LINKS } from "@/lib/config";

export default function Footer() {
  const footerLinks = SOCIAL_LINKS.filter(l => l.showInFooter);
  return (
    <footer style={{ borderTop: "1px solid var(--border)", marginTop: "4rem" }}>
      <div style={{ maxWidth: "74rem", margin: "0 auto",
        display: "flex", flexWrap: "wrap", alignItems: "center",
        justifyContent: "space-between", gap: "1rem", padding: "1.75rem 2rem" }}>
        <span className="label" style={{ color: "var(--text-dim)" }}>
          © {new Date().getFullYear()} {SITE_AUTHOR}
        </span>
        <span style={{ fontFamily: '"IBM Plex Mono"',
          fontSize: "var(--text-xxs)", color: "var(--text-dim)" }}>
          Built with Next.js · TypeScript · PostgreSQL
        </span>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {footerLinks.map(l => (
            <a key={l.label} href={l.href} target="_blank" className="footer-link">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
