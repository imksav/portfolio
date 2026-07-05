import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  await prisma.resume.updateMany({ data: { active: false }, where: { active: true } });
  const resume = await prisma.resume.create({
    data: { fileUrl: body.fileUrl, active: true },
  });
  return NextResponse.json(resume);
}
