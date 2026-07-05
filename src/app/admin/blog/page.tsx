import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { revalidatePath } from "next/cache";

async function deletePost(formData: FormData) {
  "use server";
  await prisma.blogPost.delete({ where: { id: formData.get("id") as string } });
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start",
        justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <p className="label" style={{ marginBottom: "0.25rem" }}>Admin · Blog</p>
          <h1 style={{ fontFamily: '"Fraunces",serif', fontSize: "var(--text-2xl)",
            fontWeight: 600, color: "var(--text)" }}>Blog Posts</h1>
        </div>
        <Link href="/admin/blog/new" className="admin-btn" style={{ textDecoration: "none" }}>
          + New Post
        </Link>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {posts.map((p) => (
          <div key={p.id} className="admin-row"
            style={{ background: "var(--surface)", border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)", padding: "1.25rem 1.5rem",
              display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
                <span style={{ fontFamily: '"Fraunces",serif', fontSize: "var(--text-lg)",
                  fontWeight: 500, color: "var(--text)" }}>{p.title}</span>
                <span style={{
                  fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xxs)",
                  padding: "0.15rem 0.5rem", borderRadius: 3,
                  background: p.status === "PUBLISHED" ? "rgba(16,185,129,0.12)" : "rgba(90,90,120,0.2)",
                  border: `1px solid ${p.status === "PUBLISHED" ? "rgba(16,185,129,0.35)" : "rgba(90,90,120,0.3)"}`,
                  color: p.status === "PUBLISHED" ? "var(--green)" : "var(--text-soft)",
                }}>
                  {p.status}
                </span>
              </div>
              <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xxs)",
                color: "var(--text-dim)" }}>
                {new Date(p.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric", month: "short", year: "numeric",
                })}
              </span>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
              <Link href={`/admin/blog/${p.id}`} className="admin-btn-ghost">Edit</Link>
              <form action={deletePost}>
                <input type="hidden" name="id" value={p.id} />
                <button type="submit" className="admin-btn-danger">Delete</button>
              </form>
            </div>
          </div>
        ))}
        {posts.length === 0 && (
          <div style={{ background: "var(--surface)", border: "1px dashed var(--border)",
            borderRadius: "var(--radius-md)", padding: "3rem", textAlign: "center" }}>
            <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xs)",
              color: "var(--text-dim)", marginBottom: "0.4rem" }}>// no posts yet</p>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-soft)" }}>
              Write your first post to share what you&apos;re learning.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
