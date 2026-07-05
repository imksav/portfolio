import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

async function saveProfile(formData: FormData) {
  "use server";
  const data = {
    name: formData.get("name") as string, tagline: formData.get("tagline") as string,
    bio: formData.get("bio") as string, email: formData.get("email") as string,
    location: formData.get("location") as string, linkedin: formData.get("linkedin") as string,
    github: formData.get("github") as string,
  };
  const existing = await prisma.profile.findFirst();
  if (existing) await prisma.profile.update({ where: { id: existing.id }, data });
  else await prisma.profile.create({ data });
  revalidatePath("/admin/profile"); revalidatePath("/"); revalidatePath("/about"); revalidatePath("/contact");
}

async function addExperience(formData: FormData) {
  "use server";
  const count = await prisma.experience.count();
  const endDateRaw = formData.get("endDate") as string;
  await prisma.experience.create({
    data: {
      role: formData.get("role") as string,
      organization: formData.get("organization") as string,
      startDate: new Date(formData.get("startDate") as string),
      endDate: endDateRaw ? new Date(endDateRaw) : null,
      bullets: (formData.get("bullets") as string).split("\n").map(b => b.trim()).filter(Boolean),
      order: count,
    },
  });
  revalidatePath("/admin/profile"); revalidatePath("/about");
}

async function deleteExperience(formData: FormData) {
  "use server";
  await prisma.experience.delete({ where: { id: formData.get("id") as string } });
  revalidatePath("/admin/profile"); revalidatePath("/about");
}

export default async function AdminProfilePage() {
  const profile = await prisma.profile.findFirst();
  const experiences = await prisma.experience.findMany({ orderBy: { order: "asc" } });

  const labelStyle = { display: "block" as const, fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
    textTransform: "uppercase" as const, letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "0.4rem" };

  return (
    <div style={{ maxWidth: 640 }}>
      <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem", textTransform: "uppercase",
        letterSpacing: "0.08em", color: "var(--cyan)", marginBottom: "0.25rem" }}>Admin · Profile</p>
      <h1 style={{ fontFamily: '"Fraunces", serif', fontSize: "1.75rem",
        fontWeight: 600, color: "var(--text)", marginBottom: "2rem" }}>Profile &amp; About</h1>

      {/* Profile form */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 8, padding: "1.75rem", marginBottom: "2rem" }}>
        <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem", textTransform: "uppercase",
          letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "1.25rem" }}>
          Profile details
        </p>
        <form action={saveProfile} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[
            { name: "name",     label: "Name",     placeholder: "Keshav Bhandari" },
            { name: "tagline",  label: "Tagline",  placeholder: "Data Analyst & Developer" },
            { name: "email",    label: "Email",    placeholder: "imksav@gmail.com" },
            { name: "location", label: "Location", placeholder: "United Kingdom" },
            { name: "linkedin", label: "LinkedIn URL", placeholder: "https://linkedin.com/in/…" },
            { name: "github",   label: "GitHub URL",   placeholder: "https://github.com/…" },
          ].map(f => (
            <div key={f.name}>
              <label style={labelStyle}>{f.label}</label>
              <input name={f.name} className="admin-input"
                defaultValue={(profile as Record<string, unknown>)?.[f.name] as string ?? ""}
                placeholder={f.placeholder} />
            </div>
          ))}
          <div>
            <label style={labelStyle}>Bio</label>
            <textarea name="bio" className="admin-input" rows={5}
              defaultValue={profile?.bio ?? ""} placeholder="Your bio…"
              style={{ resize: "vertical" }} />
          </div>
          <button type="submit" className="admin-btn" style={{ alignSelf: "flex-start" }}>
            Save Profile
          </button>
        </form>
      </div>

      {/* Experience */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 8, padding: "1.75rem" }}>
        <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem", textTransform: "uppercase",
          letterSpacing: "0.08em", color: "var(--text-soft)", marginBottom: "1.25rem" }}>
          Experience
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.5rem" }}>
          {experiences.map(exp => (
            <div key={exp.id} style={{ display: "flex", alignItems: "center",
              justifyContent: "space-between", gap: "1rem",
              background: "var(--surf-2)", border: "1px solid var(--border)",
              borderRadius: 6, padding: "0.875rem 1rem" }}>
              <div>
                <span style={{ fontSize: "0.85rem", color: "var(--text)" }}>{exp.role}</span>
                <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.7rem",
                  color: "var(--text-dim)", marginLeft: "0.5rem" }}>· {exp.organization}</span>
              </div>
              <form action={deleteExperience}>
                <input type="hidden" name="id" value={exp.id} />
                <button type="submit" className="admin-btn-danger">Remove</button>
              </form>
            </div>
          ))}
        </div>
        <form action={addExperience} style={{ display: "flex", flexDirection: "column", gap: "0.875rem",
          borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}>
          <p style={labelStyle}>Add Experience</p>
          {[
            { name: "role",         placeholder: "e.g. Data Analyst" },
            { name: "organization", placeholder: "e.g. Company Name" },
          ].map(f => (
            <input key={f.name} name={f.name} className="admin-input" placeholder={f.placeholder} required />
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
            <div>
              <label style={labelStyle}>Start Date</label>
              <input name="startDate" type="date" className="admin-input" required />
            </div>
            <div>
              <label style={labelStyle}>End Date (leave blank = Present)</label>
              <input name="endDate" type="date" className="admin-input" />
            </div>
          </div>
          <div>
            <label style={labelStyle}>Bullet Points (one per line)</label>
            <textarea name="bullets" className="admin-input" rows={3}
              placeholder="Achieved X by doing Y…" style={{ resize: "vertical" }} />
          </div>
          <button type="submit" className="admin-btn" style={{ alignSelf: "flex-start" }}>
            Add Experience
          </button>
        </form>
      </div>
    </div>
  );
}
