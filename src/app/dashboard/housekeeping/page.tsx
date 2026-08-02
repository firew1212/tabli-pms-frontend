"use client";

import {
  PageHeader,
  SearchInput,
  Table,
  Loading,
  EmptyState,
  Pagination,
} from "@/components/ui";
import { useEffect, useState } from "react";

import {
  getTasks,
  startTask,
  completeTask,
} from "@/services/housekeeping.service";

export default function HousekeepingPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  async function load() {
    const data = await getTasks();
    setTasks(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function start(id: string) {
    await startTask(id);
    load();
  }

  async function complete(id: string) {
    await completeTask(id);
    load();
  }

  return (
    <div>

      <PageHeader
  title="Housekeeping"
  description="Cleaning tasks"
  buttonText="New Task"
  buttonHref="/dashboard/housekeeping/create"
/>

<SearchInput
  value={search}
  onChange={setSearch}
/>

      <Table
  headers={[
    "Room",
    "Assigned",
    "Status",
    "Created",
    "Actions",
  ]}
>

        <thead>

          <tr>

            <th className="border p-2">
              Room
            </th>

            <th className="border p-2">
              Status
            </th>

            <th className="border p-2">
              Action
            </th>

          </tr>

        </thead>

        <tbody>

          {tasks.map((task) => (

            <tr key={task.id}>

              <td className="border p-2">
                {task.rooms?.room_number}
              </td>

              <td className="border p-2">
                {task.status}
              </td>

              <td className="border p-2 space-x-2">

                {task.status === "PENDING" && (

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

      </Table>

    </div>
  );
}