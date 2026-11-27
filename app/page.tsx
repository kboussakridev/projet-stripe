"use client"

import { api } from "@/convex/_generated/api"
import { useQuery } from "convex/react"


export default function Home() {
  const tasks = useQuery(api.tasks.getAllTasks)
  return (
    <>
    <h1>Toutes les tâches de convex</h1>
    {tasks?.map((task) => (
      <div key={task._id}>
        <h2>
          {task.text},
          Terminer: {task.isCompleted ? "Oui" : "Non"}
        </h2>
        <p></p>
      </div>
    ))}
    </>
  )
}
