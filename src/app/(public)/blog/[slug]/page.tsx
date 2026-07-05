import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || post.status !== "PUBLISHED") notFound();

  return (
    <article style={{ maxWidth: "68ch" }}>
      {post.publishedAt && (
        <p className="label" style={{ marginBottom: "1rem" }}>
          {new Date(post.publishedAt).toLocaleDateString("en-GB", { day:"numeric", month:"long", year:"numeric" })}
        </p>
      )}
      <h1 style={{ marginBottom: "2rem" }}>{post.title}</h1>
      <div style={{ color: "var(--text-soft)", lineHeight: 1.85 }}>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
