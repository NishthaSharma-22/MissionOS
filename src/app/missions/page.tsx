"use client"

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

type Mission = {
    id: string;
    name: string;
    description: string | null;
    status: string;
}

export default function MissionsPage(){
    const [missions, setMissions] = useState<Mission[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(()=>{
        fetch("/api/missions")
        .then((res)=>res.json())
        .then((data)=>{
            setMissions(data);
            setLoading(false)
        })
    }, [])

    if (loading){
        return <div>Loading missions</div>
    }
    return(
        <main className="p-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Missions</h1>
                    <p className="text-muted-foreground">Create and manage missions</p>
                </div>
                
                <button 
                onClick={()=> window.location.href="/missions/new"}
                className="flex items-center justify-center rounded-sm bg-black text-white p-2 hover:bg-muted hover:text-black cursor-pointer">
                    <Plus />
                    <p>Create Mission</p>
                </button>
            </div>
            <div className="mt-8">
                {
                    missions.length === 0? (
                        <div className="p-8 text-center border-dashed border-2 border-gray-400">
                            <h2 className="text-xl font-semibold">No missions yet</h2>
                            <p className="mt-2 text-gray-500">Create a mission to get started</p>
                        </div>

                    ):(
                        <div
                        className="grid gap-4">
                            {missions.map((mission)=>(
                                <a key={mission.id} 
                                href={`/missions/${mission.id}`}
                                className="border p-5 rounded-sm">
                                    <h2 className="text-xl font-semibold">{mission.name}</h2>
                                    {mission.description && (
                                        <p className="mt-2 text-gray-500">{mission.description}</p>
                                    )}
                                    <div className="mt-3 text-sm">
                                        Status: {mission.status}
                                    </div>
                                </a>
                            ))}
                        </div>

                    )
                }
            </div>
        </main>
    )
}