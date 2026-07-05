import { prisma } from "@/lib/prisma";
import ContactForm from "@/components/ContactForm";
import { SOCIAL_LINKS, SITE_LOCATION, SITE_EMAIL } from "@/lib/config";

export default async function ContactPage() {
  const profile = await prisma.profile.findFirst();
  const contactLinks = SOCIAL_LINKS.filter(l => l.showInContact);

  // Build info cards from config + profile overrides
  const infoCards = [
    {
      label: "Email",
      value: profile?.email ?? SITE_EMAIL,
      href:  `mailto:${profile?.email ?? SITE_EMAIL}`,
      color: "var(--cyan)",
    },
    ...contactLinks
      .filter(l => !l.href.startsWith("mailto:"))
      .map(l => ({
        label: l.label,
        value: l.href.replace("https://", ""),
        href:  l.href,
        color: l.color,
      })),
    {
      label: "Location",
      value: profile?.location ?? SITE_LOCATION,
      href:  null as string | null,
      color: "var(--amber)",
    },
  ];

  return (
    <div>
      <p className="label" style={{ marginBottom: "0.75rem" }}>Get in touch</p>
      <h1 style={{ marginBottom: "1rem" }}>Contact</h1>
      <p style={{ marginBottom: "3rem", maxWidth: "52ch" }}>
        Open to Data Analyst, Data Science, and ML Engineering roles in the UK.
        Drop me a message and I&apos;ll get back to you.
      </p>

      <div className="contact-grid" style={{ display: "grid",
        gridTemplateColumns: "1fr 1.5fr", gap: "3rem", alignItems: "start" }}>

        {/* Info cards — no event handlers, pure CSS hover */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
          {infoCards.map(({ label, value, href, color }) => (
            <div key={label} className="glass hover-lift"
              style={{ borderRadius: "var(--radius-md)", padding: "1.25rem 1.5rem",
                border: "1px solid var(--border)" }}>
              <p className="label" style={{ color, marginBottom: "0.4rem" }}>{label}</p>
              {href ? (
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined}
                  style={{ color: "var(--text)", textDecoration: "none",
                    fontSize: "var(--text-base)", transition: "color 0.2s" }}
                  className="contact-value-link">
                  {value}
                </a>
              ) : (
                <span style={{ color: "var(--text)", fontSize: "var(--text-base)" }}>{value}</span>
              )}
            </div>
          ))}

          <div className="glass" style={{ borderRadius: "var(--radius-md)",
            padding: "1.25rem 1.5rem", border: "1px solid rgba(16,185,129,0.25)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
              <span className="animate-pulse-glow" style={{ width: 8, height: 8,
                borderRadius: "50%", background: "var(--green)", display: "inline-block" }} />
              <span className="label" style={{ color: "var(--green)" }}>
                Available · UK Graduate Route
              </span>
            </div>
            <p style={{ fontSize: "var(--text-sm)" }}>
              Eligible to work full-time. Available immediately.
            </p>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
