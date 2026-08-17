"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  params: Promise<{
    missionId: string;
  }>;
};

export default function NewCrewMemberPage({ params }: Props) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [spiritAnimal, setSpiritAnimal] = useState("");
  const [bio, setBio] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const { missionId } = await params;

    if (!name.trim()) {
      setError("Crew member name is required.");
      return;
    }

    if (!position.trim()) {
      setError("Crew member position is required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/missions/${missionId}/crew`, {
        method: "POST",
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
        throw new Error(data.error || "Failed to add crew member.");
      }

      router.push(`/missions/${missionId}`);
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <button onClick={() => router.back()} className="mb-6 text-sm text-gray-500 hover:text-black">
        ← Back to Mission
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">Add Crew Member</h1>

        <p className="mt-2 text-gray-500">Add someone to your mission crew.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium">Name</label>

          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Hermione Sharma"
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        {/* Position */}
        <div>
          <label className="mb-2 block text-sm font-medium">Position</label>

          <input
            value={position}
            onChange={(event) => setPosition(event.target.value)}
            placeholder="e.g. Mission Commander"
            className="w-full rounded-md border px-3 py-2"
          />

          <p className="mt-1 text-xs text-gray-500">
            Enter any position that makes sense for this mission.
          </p>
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
            placeholder="Tell the crew something about this person..."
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
            disabled={loading}
            className="rounded-md bg-black px-5 py-2 text-white disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Crew Member"}
          </button>
        </div>
      </form>
    </main>
  );
}
