/**
 * SITE CONFIG — edit this file to update links across the whole site.
 * Add/remove social entries and they'll appear in the navbar, footer,
 * homepage hero, and contact page automatically.
 */

export const SITE_AUTHOR = "Keshav Bhandari";
export const SITE_TAGLINE = "Data Analyst & Developer";
export const SITE_EMAIL   = "imksav@gmail.com";
export const SITE_LOCATION = "United Kingdom";

/**
 * Social links — add more entries here to show them everywhere.
 * 'showInNav'   → appears in navbar quick-links
 * 'showInFooter'→ appears in footer
 * 'showInHero'  → appears as button in homepage hero panel
 * 'showInContact'→ appears as info card on contact page
 */
export const SOCIAL_LINKS = [
  {
    label:          "GitHub",
    href:           "https://github.com/imksav",
    color:          "var(--cyan)",
    showInNav:      true,
    showInFooter:   true,
    showInHero:     true,
    showInContact:  true,
  },
  {
    label:          "LinkedIn",
    href:           "https://linkedin.com/in/imksav",
    color:          "var(--violet)",
    showInNav:      false,
    showInFooter:   true,
    showInHero:     true,
    showInContact:  true,
  },
  {
    label:          "Email",
    href:           `mailto:${SITE_EMAIL}`,
    color:          "var(--cyan)",
    showInNav:      false,
    showInFooter:   false,
    showInHero:     true,
    showInContact:  true,
  },
  // ── Add more below ─────────────────────────────────────────────────
  // {
  //   label:        "Twitter / X",
  //   href:         "https://twitter.com/yourhandle",
  //   color:        "var(--text-soft)",
  //   showInNav:    false,
  //   showInFooter: true,
  //   showInHero:   false,
  //   showInContact:true,
  // },
  // {
  //   label:        "Kaggle",
  //   href:         "https://kaggle.com/yourhandle",
  //   color:        "var(--teal)",
  //   showInNav:    false,
  //   showInFooter: false,
  //   showInHero:   false,
  //   showInContact:true,
  // },
];
