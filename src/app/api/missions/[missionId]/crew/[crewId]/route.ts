import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

type RouteContext = {
  params: Promise<{
    missionId: string;
    crewId: string;
  }>;
};

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { missionId, crewId } = await params;
    const body = await request.json();

    if (!body.name?.trim()) {
      return NextResponse.json({ error: "Crew member name is required." }, { status: 400 });
    }

    if (!body.position?.trim()) {
      return NextResponse.json({ error: "Crew member position is required." }, { status: 400 });
    }

    // Make sure the crew member belongs to this mission
    const existingCrewMember = await prisma.crewMember.findFirst({
      where: {
        id: crewId,
        missionId,
      },
    });

    if (!existingCrewMember) {
      return NextResponse.json({ error: "Crew member not found." }, { status: 404 });
    }

    const crewMember = await prisma.crewMember.update({
      where: {
        id: crewId,
      },
      data: {
        name: body.name.trim(),
        position: body.position.trim(),
        spiritAnimal: body.spiritAnimal?.trim() || null,
        bio: body.bio?.trim() || null,
        avatarUrl: body.avatarUrl || null,
      },
    });

    return NextResponse.json(crewMember);
  } catch (error) {
    console.error("Failed to update crew member:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to update crew member",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const { missionId, crewId } = await params;

    // Make sure this crew member belongs to this mission
    const existingCrewMember = await prisma.crewMember.findFirst({
      where: {
        id: crewId,
        missionId,
      },
    });

    if (!existingCrewMember) {
      return NextResponse.json({ error: "Crew member not found." }, { status: 404 });
    }

    await prisma.crewMember.delete({
      where: {
        id: crewId,
      },
    });

    return NextResponse.json({
      message: "Crew member deleted successfully.",
    });
  } catch (error) {
    console.error("Failed to delete crew member:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to delete crew member",
      },
      { status: 500 },
    );
  }
}
