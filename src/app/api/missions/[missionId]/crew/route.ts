import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

type RouteContext = {
  params: Promise<{
    missionId: string;
  }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { missionId } = await params;

    const crew = await prisma.crewMember.findMany({
      where: {
        missionId,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return NextResponse.json(crew);
  } catch (error) {
    console.error("Failed to fetch crew:", error);

    return NextResponse.json({ error: "Failed to fetch crew" }, { status: 500 });
  }
}

export async function POST(request: Request, { params }: RouteContext) {
  try {
    const { missionId } = await params;
    const body = await request.json();

    if (!body.name?.trim()) {
      return NextResponse.json({ error: "Crew member name is required." }, { status: 400 });
    }

    if (!body.position?.trim()) {
      return NextResponse.json({ error: "Crew member position is required." }, { status: 400 });
    }

    const mission = await prisma.mission.findUnique({
      where: {
        id: missionId,
      },
    });

    if (!mission) {
      return NextResponse.json({ error: "Mission not found." }, { status: 404 });
    }

    const crewMember = await prisma.crewMember.create({
      data: {
        missionId,
        name: body.name.trim(),
        position: body.position.trim(),
        spiritAnimal: body.spiritAnimal?.trim() || null,
        bio: body.bio?.trim() || null,
        avatarUrl: body.avatarUrl || null,
      },
    });

    return NextResponse.json(crewMember, { status: 201 });
  } catch (error) {
    console.error("Failed to create crew member:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to create crew member",
      },
      { status: 500 },
    );
  }
}
