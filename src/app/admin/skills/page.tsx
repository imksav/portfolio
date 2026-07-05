import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

async function addCategory(formData: FormData) {
  "use server";
  const name = formData.get("name") as string;
  if (!name?.trim()) return;
  const count = await prisma.skillCategory.count();
  await prisma.skillCategory.create({ data: { name, order: count } });
  revalidatePath("/admin/skills"); revalidatePath("/skills");
}
async function deleteCategory(formData: FormData) {
  "use server";
  await prisma.skillCategory.delete({ where: { id: formData.get("id") as string } });
  revalidatePath("/admin/skills"); revalidatePath("/skills");
}
async function addSkill(formData: FormData) {
  "use server";
  const name = formData.get("name") as string;
  const categoryId = formData.get("categoryId") as string;
  if (!name?.trim()) return;
  await prisma.skill.create({ data: { name, categoryId } });
  revalidatePath("/admin/skills"); revalidatePath("/skills");
}
async function deleteSkill(formData: FormData) {
  "use server";
  await prisma.skill.delete({ where: { id: formData.get("id") as string } });
  revalidatePath("/admin/skills"); revalidatePath("/skills");
}

export default async function AdminSkillsPage() {
  const categories = await prisma.skillCategory.findMany({
    include: { skills: true }, orderBy: { order: "asc" },
  });

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
          textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cyan)", marginBottom: "0.25rem" }}>
          Admin · Skills
        </p>
        <h1 style={{ fontFamily: '"Fraunces", serif', fontSize: "1.75rem",
          fontWeight: 600, color: "var(--text)" }}>Skills</h1>
      </div>

      {/* Add category */}
      <form action={addCategory} style={{ display: "flex", gap: "0.75rem", marginBottom: "2rem" }}>
        <input name="name" className="admin-input" style={{ maxWidth: 280 }}
          placeholder="New category (e.g. Cloud & DevOps)" required />
        <button type="submit" className="admin-btn">Add Category</button>
      </form>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {categories.map((cat) => (
          <div key={cat.id} style={{ background: "var(--surface)", border: "1px solid var(--border)",
            borderRadius: 8, overflow: "hidden" }}>
            {/* Category header */}
            <div style={{ padding: "0.875rem 1.25rem", background: "var(--surf-2)",
              borderBottom: "1px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.75rem",
                color: "var(--cyan)", letterSpacing: "0.06em" }}>{cat.name}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
                  color: "var(--text-dim)" }}>{cat.skills.length} skills</span>
                <form action={deleteCategory}>
                  <input type="hidden" name="id" value={cat.id} />
                  <button type="submit" className="admin-btn-danger">Delete category</button>
                </form>
              </div>
            </div>

            {/* Skills */}
            <div style={{ padding: "1rem 1.25rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
                {cat.skills.map(s => (
                  <span key={s.id} style={{
                    display: "flex", alignItems: "center", gap: "0.4rem",
                    fontFamily: '"IBM Plex Mono"', fontSize: "0.72rem",
                    padding: "0.25rem 0.6rem", borderRadius: 4,
                    background: "var(--surf-3)", border: "1px solid var(--border)",
                    color: "var(--text-soft)",
                  }}>
                    {s.name}
                    <form action={deleteSkill} style={{ display: "inline" }}>
                      <input type="hidden" name="id" value={s.id} />
                      <button type="submit" style={{ background: "none", border: "none",
                        color: "#ef4444", cursor: "pointer", fontSize: "0.85rem",
                        lineHeight: 1, padding: 0 }}>×</button>
                    </form>
                  </span>
                ))}
              </div>
              <form action={addSkill} style={{ display: "flex", gap: "0.5rem" }}>
                <input type="hidden" name="categoryId" value={cat.id} />
                <input name="name" className="admin-input" style={{ maxWidth: 200, padding: "0.4rem 0.7rem" }}
                  placeholder="Add skill…" required />
                <button type="submit" className="admin-btn-ghost">Add</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
