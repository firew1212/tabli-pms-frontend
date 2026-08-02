"use client";

import { useEffect, useState } from "react";

import {
  getMaintenance,
  startMaintenance,
  completeMaintenance,
} from "@/services/maintenance.service";

export default function MaintenancePage() {
  const [tasks, setTasks] = useState<any[]>([]);

  async function load() {
    const data = await getMaintenance();
    setTasks(data);
  }

  async function start(id: string) {
    await startMaintenance(id);
    load();
  }

  async function complete(id: string) {
    await completeMaintenance(id);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Maintenance
      </h1>

      <table className="w-full border">

        <thead>
          <tr>
            <th className="border p-3">Room</th>
            <th className="border p-3">Title</th>
            <th className="border p-3">Status</th>
            <th className="border p-3">Action</th>
          </tr>
        </thead>

        <tbody>

          {tasks.map((task) => (

            <tr key={task.id}>

              <td className="border p-3">
                {task.rooms?.room_number}
              </td>

              <td className="border p-3">
                {task.title}
              </td>

              <td className="border p-3">
                {task.status}
              </td>

              <td className="border p-3 space-x-2">

                {task.status === "OPEN" && (
                  <button
                    onClick={() => start(task.id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Start
                  </button>
                )}

                {task.status === "IN_PROGRESS" && (
                  <button
                    onClick={() => complete(task.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Complete
                  </button>
                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}