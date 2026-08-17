"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type CrewMember = {
  id: string;
  name: string;
  position: string;
  spiritAnimal: string | null;
  bio: string | null;
  avatarUrl: string | null;
};

export default function EditCrewMemberPage() {
  const router = useRouter();
  const params = useParams();

  const missionId = params.missionId as string;
  const crewId = params.crewId as string;

  const [crewMember, setCrewMember] = useState<CrewMember | null>(null);

  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [spiritAnimal, setSpiritAnimal] = useState("");
  const [bio, setBio] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCrewMember() {
      try {
        const response = await fetch(`/api/missions/${missionId}/crew`);

        if (!response.ok) {
          throw new Error("Failed to load crew.");
        }

        const crew = await response.json();

        const member = crew.find((item: CrewMember) => item.id === crewId);

        if (!member) {
          throw new Error("Crew member not found.");
        }

        setCrewMember(member);
        setName(member.name);
        setPosition(member.position);
        setSpiritAnimal(member.spiritAnimal || "");
        setBio(member.bio || "");
      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to load crew member.");
      } finally {
        setLoading(false);
      }
    }

    loadCrewMember();
  }, [missionId, crewId]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Crew member name is required.");
      return;
    }

    if (!position.trim()) {
      setError("Crew member position is required.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const response = await fetch(`/api/missions/${missionId}/crew/${crewId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          position,
          spiritAnimal,
          bio,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update crew member.");
      }

      router.push(`/missions/${missionId}`);
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <p className="text-gray-500">Loading crew member...</p>
      </main>
    );
  }

  if (!crewMember) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <div className="rounded-md border border-red-300 bg-red-50 p-4 text-red-600">
          {error || "Crew member not found."}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <button onClick={() => router.back()} className="mb-6 text-sm text-gray-500 hover:text-black">
        ← Back to Mission
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">Edit Crew Member</h1>

        <p className="mt-2 text-gray-500">Update this crew member's mission profile.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium">Name</label>

          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        {/* Position */}
        <div>
          <label className="mb-2 block text-sm font-medium">Position</label>

          <input
            value={position}
            onChange={(event) => setPosition(event.target.value)}
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        {/* Spirit Animal */}
        <div>
          <label className="mb-2 block text-sm font-medium">Spirit Animal</label>

          <input
            value={spiritAnimal}
            onChange={(event) => setSpiritAnimal(event.target.value)}
            placeholder="e.g. Wolf"
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        {/* Bio */}
        <div>
          <label className="mb-2 block text-sm font-medium">Bio</label>

          <textarea
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            rows={5}
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        {error && (
          <div className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-md border px-4 py-2"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-black px-5 py-2 text-white disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </main>
  );
}
