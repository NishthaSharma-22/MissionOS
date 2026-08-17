"use client";

import { MoveLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { renderToPipeableStream } from "react-dom/server";

export default function NewMissionsPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("PLANNING");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      setError("mission name is required");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/missions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
          status,
          startDate: startDate || null,
          endDate: endDate || null,
        }),
      });
      const text = await response.text();

      console.log("API response:", text);

      if (!response.ok) {
        throw new Error(text || "Failed to create mission");
      }

      const data = JSON.parse(text);

      router.push(`/missions/${data.id}`);
    } catch (error) {
      setError(error instanceof Error ? error.message : "something went wrong");
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="mx-auto max-w-2xl p-8">
      <div className="mb-8">
        <button
          onClick={() => router.push("/missions")}
          className="mb-4 flex cursor-pointer items-center justify-center gap-2 text-sm text-gray-500 hover:text-black"
        >
          <MoveLeftIcon size={15} />
          <p>Back to missions</p>
        </button>
        <h1 className="text-3xl">Create mission</h1>
        <p className="mt-2 text-gray-500">set up basic information for your mission</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium">Mission Name</label>

          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. MMAARS Analog Mission 01"
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        {/* Description */}
        <div>
          <label className="mb-2 block text-sm font-medium">Description</label>

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe the mission..."
            rows={4}
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        {/* Status */}
        <div>
          <label className="mb-2 block text-sm font-medium">Status</label>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-full rounded-md border px-3 py-2"
          >
            <option value="PLANNING">Planning</option>
            <option value="ACTIVE">Active</option>
            <option value="COMPLETED">Completed</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Start Date</label>

            <input
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              className="w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">End Date</label>

            <input
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
              className="w-full rounded-md border px-3 py-2"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => router.push("/missions")}
            className="rounded-md border px-4 py-2"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-black px-5 py-2 text-white disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Mission"}
          </button>
        </div>
      </form>
    </main>
  );
}
