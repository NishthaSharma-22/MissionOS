"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  missionId: string;
  crewId: string;
};

export default function DeleteCrewButton({ missionId, crewId }: Props) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to remove this crew member from the mission?",
    );

    if (!confirmed) {
      return;
    }

    setDeleting(true);

    try {
      const response = await fetch(`/api/missions/${missionId}/crew/${crewId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete crew member.");
      }

      router.refresh();
    } catch (error) {
      console.error(error);

      window.alert(error instanceof Error ? error.message : "Failed to delete crew member.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="text-sm text-red-500 hover:text-red-700 disabled:opacity-50"
    >
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}
