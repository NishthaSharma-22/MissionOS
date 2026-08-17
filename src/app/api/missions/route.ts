import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

export async function GET() {
  try {
    const missions = await prisma.mission.findMany({
      include: {
        crew: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(missions);
  } catch (error) {
    console.error("Failed to fetch missions:", error);

    return NextResponse.json({ error: "Failed to fetch missions" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log("CREATE MISSION BODY:", body);

    const mission = await prisma.mission.create({
      data: {
        name: body.name,
        description: body.description || null,
        status: body.status || "PLANNING",
        startDate: body.startDate ? new Date(body.startDate) : null,
        endDate: body.endDate ? new Date(body.endDate) : null,
      },
    });

    console.log("CREATED MISSION:", mission);

    return NextResponse.json(mission, { status: 201 });
  } catch (error) {
    console.error("CREATE MISSION ERROR:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}