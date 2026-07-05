import { prisma } from "@/lib/prisma";
import BlogForm from "../BlogForm";
import { notFound } from "next/navigation";
export default async function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div>
      <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem", textTransform: "uppercase",
        letterSpacing: "0.08em", color: "var(--cyan)", marginBottom: "0.25rem" }}>Admin · Blog</p>
      <h1 style={{ fontFamily: '"Fraunces", serif', fontSize: "1.75rem",
        fontWeight: 600, color: "var(--text)", marginBottom: "2rem" }}>Edit Post</h1>
      <BlogForm initial={post} />
    </div>
  );
}
