"use client";

import { useRouter } from "next/navigation";

import RoomForm from "@/app/dashboard/rooms/RoomForm";

import { createRoom } from "@/services/rooms.service";

export default function CreateRoomPage() {

  const router = useRouter();

  async function save(data: any) {

    try {

      await createRoom(data);

      alert("Room created successfully.");

      router.push("/dashboard/rooms");

    } catch (error) {

      console.error(error);

      alert("Failed to create room.");

    }

  }

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Create Room
      </h1>

      <RoomForm
        onSubmit={save}
      />

    </div>

  );

}