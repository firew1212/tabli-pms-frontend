"use client";

import { useEffect, useState } from "react";
import { getRoomTypes } from "@/services/room-types.service";

interface Props {
  initialData?: any;
  onSubmit: (data: any) => Promise<void>;
}

export default function RoomForm({
  initialData,
  onSubmit,
}: Props) {

  const [roomTypes, setRoomTypes] = useState<any[]>([]);

  const [form, setForm] = useState({
    room_number: "",
    floor: 1,
    base_price: 0,
    room_type_id: "",
    status: "READY",
  });

  useEffect(() => {
    loadRoomTypes();
  }, []);

  useEffect(() => {
    if (initialData) {
      setForm({
        room_number: initialData.room_number,
        floor: initialData.floor,
        base_price: initialData.base_price,
        room_type_id: initialData.room_type_id,
        status: initialData.status,
      });
    }
  }, [initialData]);

  async function loadRoomTypes() {
    const data = await getRoomTypes();
    setRoomTypes(data);
  }

  function handleChange(
  e: React.ChangeEvent<
    HTMLInputElement | HTMLSelectElement
  >,
) {

  const value =
    e.target.name === "room_type_id"
      ? Number(e.target.value)
      : e.target.value;

  setForm({

    ...form,

    [e.target.name]: value,

  });

}

  async function submit(
    e: React.FormEvent,
  ) {
    e.preventDefault();
    await onSubmit(form);
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-4 max-w-xl"
    >

      <input
        name="room_number"
        placeholder="Room Number"
        value={form.room_number}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        required
      />

      <input
        type="number"
        name="floor"
        placeholder="Floor"
        value={form.floor}
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <input
        type="number"
        name="base_price"
        placeholder="Base Price"
        value={form.base_price}
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <select
        name="room_type_id"
        value={form.room_type_id}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        required
      >

        <option value="">
          Select Room Type
        </option>

        {roomTypes.map((type) => (

          <option
            key={type.id}
            value={type.id}
          >
            {type.name}
          </option>

        ))}

      </select>

      <button
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        Save Room
      </button>

    </form>
  );
}