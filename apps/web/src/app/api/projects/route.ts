import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const body = await request.json();
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const moduleName = typeof body.module === "string" ? body.module.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : undefined;

  if (!name || !moduleName) {
    return NextResponse.json(
      { error: "Name and module are required." },
      { status: 400 },
    );
  }

  const project = await prisma.project.create({
    data: {
      name,
      module: moduleName,
      description: description || null,
    },
  });

  return NextResponse.json({ project }, { status: 201 });
}
