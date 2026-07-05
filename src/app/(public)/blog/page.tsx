import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { status: "PUBLISHED" }, orderBy: { publishedAt: "desc" } });

  return (
    <div>
      <p className="label" style={{ marginBottom: "0.75rem" }}>Writing</p>
      <h1 style={{ marginBottom: "0.75rem" }}>Notes &amp; Blog</h1>
      <p style={{ marginBottom: "3rem", maxWidth: "50ch" }}>Thoughts on data, ML, and building things.</p>

      {posts.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "1px",
          border: "1px solid var(--border)", borderRadius: "var(--radius-md)",
          overflow: "hidden", background: "var(--border)" }}>
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
              <div className="glass-hover" style={{ background: "var(--surface)",
                padding: "1.75rem 2rem", display: "grid",
                gridTemplateColumns: "1fr auto", gap: "2rem", alignItems: "center" }}>
                <div>
                  <h2 style={{ fontSize: "var(--text-xl)", fontFamily: '"Fraunces",serif',
                    marginBottom: "0.4rem" }}>{post.title}</h2>
                  {post.excerpt && <p style={{ fontSize: "var(--text-sm)" }}>{post.excerpt}</p>}
                </div>
                {post.publishedAt && (
                  <span style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xxs)",
                    color: "var(--text-dim)", whiteSpace: "nowrap" }}>
                    {new Date(post.publishedAt).toLocaleDateString("en-GB", { month:"short", year:"numeric" })}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="glass" style={{ borderRadius: "var(--radius-md)", padding: "3rem 2rem", textAlign: "center" }}>
          <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "var(--text-xs)",
            color: "var(--text-dim)", marginBottom: "0.5rem" }}>// no posts yet</p>
          <p style={{ fontSize: "var(--text-sm)" }}>Posts will appear once published from the admin panel.</p>
        </div>
      )}
    </div>
  );
}
