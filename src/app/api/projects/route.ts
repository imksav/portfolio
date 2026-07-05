import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const project = await prisma.project.create({
    data: {
      title: body.title,
      description: body.description,
      techStack: body.techStack ?? [],
      githubUrl: body.githubUrl,
      liveUrl: body.liveUrl,
      imageUrl: body.imageUrl,
      featured: body.featured ?? false,
    },
  });
  return NextResponse.json(project);
}
