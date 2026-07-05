import { prisma } from "@/lib/prisma";
import ProjectForm from "../ProjectForm";
import { notFound } from "next/navigation";
export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) notFound();
  return (
    <div>
      <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem", textTransform: "uppercase",
        letterSpacing: "0.08em", color: "var(--cyan)", marginBottom: "0.25rem" }}>Admin · Projects</p>
      <h1 style={{ fontFamily: '"Fraunces", serif', fontSize: "1.75rem",
        fontWeight: 600, color: "var(--text)", marginBottom: "2rem" }}>Edit Project</h1>
      <ProjectForm initial={project} />
    </div>
  );
}
