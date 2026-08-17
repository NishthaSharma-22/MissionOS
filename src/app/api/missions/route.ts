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

    const mission = await prisma.mission.create({
      data: {
        name: body.name,
        description: body.description || null,
        patchUrl: body.patchUrl || null,
        status: body.status || "PLANNING",
        startDate: body.startDate ? new Date(body.startDate) : null,
        endDate: body.endDate ? new Date(body.endDate) : null,
      },
    });

    return NextResponse.json(mission, { status: 201 });
  } catch (error) {
    console.error("Failed to create mission:", error);

    return NextResponse.json({ error: "Failed to create mission" }, { status: 500 });
  }
}
