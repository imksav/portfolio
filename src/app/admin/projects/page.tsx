import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { revalidatePath } from "next/cache";

async function deleteProject(formData: FormData) {
  "use server";
  await prisma.project.delete({ where: { id: formData.get("id") as string } });
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
}

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start",
        justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem",
            textTransform: "uppercase", letterSpacing: "0.08em",
            color: "var(--cyan)", marginBottom: "0.25rem" }}>Admin · Projects</p>
          <h1 style={{ fontFamily: '"Fraunces", serif', fontSize: "1.75rem",
            fontWeight: 600, color: "var(--text)" }}>Projects</h1>
        </div>
        <Link href="/admin/projects/new" className="admin-btn" style={{ textDecoration: "none" }}>
          + New Project
        </Link>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {projects.map((p) => (
          <div key={p.id} className="admin-row"
            style={{ background: "var(--surface)", border: "1px solid var(--border)",
              borderRadius: 8, padding: "1.25rem 1.5rem",
              display: "flex", alignItems: "center",
              justifyContent: "space-between", gap: "1rem" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center",
                gap: "0.75rem", marginBottom: "0.3rem" }}>
                <span style={{ fontFamily: '"Fraunces", serif', fontSize: "1rem",
                  fontWeight: 500, color: "var(--text)" }}>{p.title}</span>
                {p.featured && (
                  <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.6rem",
                    padding: "0.15rem 0.5rem", borderRadius: 3,
                    background: "rgba(245,158,11,0.12)",
                    border: "1px solid rgba(245,158,11,0.3)",
                    color: "var(--amber)" }}>Featured</span>
                )}
              </div>
              <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.72rem",
                color: "var(--text-dim)" }}>{p.techStack.join(" · ")}</p>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
              {p.githubUrl && (
                <a href={p.githubUrl} target="_blank"
                  style={{ fontSize: "0.75rem", color: "var(--cyan)", textDecoration: "none" }}>↗</a>
              )}
              <Link href={`/admin/projects/${p.id}`} className="admin-btn-ghost">Edit</Link>
              <form action={deleteProject}>
                <input type="hidden" name="id" value={p.id} />
                <button type="submit" className="admin-btn-danger">Delete</button>
              </form>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <div style={{ background: "var(--surface)", border: "1px dashed var(--border)",
            borderRadius: 8, padding: "3rem", textAlign: "center" }}>
            <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.8rem",
              color: "var(--text-dim)" }}>// no projects yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
