import { notFound } from "next/navigation";
import prisma from "@/lib/database/prisma";
import DeleteCrewButton from "@/components/DeleteCrewButton";

type MissionPageProps = {
  params: Promise<{
    missionId: string;
  }>;
};

export default async function MissionPage({ params }: MissionPageProps) {
  const { missionId } = await params;

  const mission = await prisma.mission.findUnique({
    where: {
      id: missionId,
    },
    include: {
      crew: true,
    },
  });

  if (!mission) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl p-8">
      {/* Header */}
      <div className="mb-8">
        <a href="/missions" className="mb-4 inline-block text-sm text-gray-500 hover:text-black">
          ← Back to Missions
        </a>

        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 text-sm font-medium tracking-wider text-gray-500 uppercase">
              Mission
            </div>

            <h1 className="text-4xl font-bold">{mission.name}</h1>

            {mission.description && (
              <p className="mt-3 max-w-2xl text-gray-500">{mission.description}</p>
            )}
          </div>

          <div className="rounded-full border px-4 py-2 text-sm font-medium">{mission.status}</div>
        </div>
      </div>

      {/* Mission Information */}
      <section className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border p-5">
          <p className="text-sm text-gray-500">Start Date</p>
          <p className="mt-2 font-medium">
            {mission.startDate ? mission.startDate.toLocaleDateString() : "Not set"}
          </p>
        </div>

        <div className="rounded-lg border p-5">
          <p className="text-sm text-gray-500">End Date</p>
          <p className="mt-2 font-medium">
            {mission.endDate ? mission.endDate.toLocaleDateString() : "Not set"}
          </p>
        </div>

        <div className="rounded-lg border p-5">
          <p className="text-sm text-gray-500">Crew Members</p>
          <p className="mt-2 text-2xl font-bold">{mission.crew.length}</p>
        </div>
      </section>

      {/* Crew */}
      <section className="rounded-lg border p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Crew</h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage the people participating in this mission.
            </p>
          </div>

          <a
            href={`/missions/${mission.id}/crew/new`}
            className="rounded-md bg-black px-4 py-2 text-sm text-white"
          >
            + Add Crew Member
          </a>
        </div>

        {mission.crew.length === 0 ? (
          <div className="rounded-lg border border-dashed p-10 text-center">
            <h3 className="font-medium">No crew members yet</h3>

            <p className="mt-2 text-sm text-gray-500">Add your mission crew to get started.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mission.crew.map((member) => (
              <div key={member.id} className="rounded-lg border p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{member.name}</h3>

                    <p className="mt-1 text-sm text-gray-500">{member.position}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={`/missions/${mission.id}/crew/${member.id}/edit`}
                      className="text-sm text-gray-500 hover:text-black"
                    >
                      Edit
                    </a>
                    <DeleteCrewButton missionId={mission.id} crewId={member.id} />
                  </div>
                </div>

                {member.spiritAnimal && (
                  <p className="mt-3 text-sm">
                    Spirit Animal: <span className="font-medium">{member.spiritAnimal}</span>
                  </p>
                )}

                {member.bio && <p className="mt-3 text-sm text-gray-500">{member.bio}</p>}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
