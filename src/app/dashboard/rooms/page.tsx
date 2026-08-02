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

import Link from "next/link";

import {
  getRooms,
  updateRoomStatus,
} from "@/services/rooms.service";

export default function RoomsPage() {

  const [rooms, setRooms] = useState<any[]>([]);
   const [search, setSearch] = useState("");

   async function changeStatus(
  id: string,
  status: string,
) {

  try {

    await updateRoomStatus(
      id,
      status,
    );

    loadRooms();

  } catch(error) {

    console.error(error);

    alert("Failed to update status");

  }

}

  useEffect(() => {
    loadRooms();
  }, []);
  

  async function loadRooms() {
    try {
      const data = await getRooms();
      setRooms(data);
    } catch (error) {
      console.error(error);
    }
  }

  function badge(status: string) {

    switch (status) {

      case "READY":
        return "bg-green-100 text-green-700";

      case "OCCUPIED":
        return "bg-red-100 text-red-700";

      case "CLEANING":
        return "bg-yellow-100 text-yellow-700";

      case "MAINTENANCE":
        return "bg-gray-200 text-gray-700";

      default:
        return "bg-gray-100";

    }

  }

  return (

<div>

<PageHeader
  title="Rooms"
  description="Manage hotel rooms"
  buttonText="Add Room"
  buttonHref="/dashboard/rooms/create"
/>

<SearchInput
  value={search}
  onChange={setSearch}
/>

<Table
  headers={[
    "Room",
    "Type",
    "Floor",
    "Status",
    "Actions",
  ]}
>

<thead className="bg-gray-100">

<tr>

<th className="border p-3">Room</th>

<th className="border p-3">Type</th>

<th className="border p-3">Floor</th>

<th className="border p-3">Status</th>

<th className="border p-3">Price</th>

<th className="border p-3">Action</th>

</tr>

</thead>

<tbody>

{rooms.map(room=>(

<tr key={room.id}>

<td className="border p-3">

{room.room_number}

</td>

<td className="border p-3">

{room.types?.name}

</td>

<td className="border p-3">

{room.floor}

</td>

<td className="border p-3">

<span
className={`px-3 py-1 rounded ${badge(room.status)}`}
>

{room.status}

</span>

</td>

<td className="border p-3">

{room.base_price}

</td>

<td className="border p-3 space-x-3">


<Link

href={`/dashboard/rooms/${room.id}`}

className="text-blue-600"

>

Edit

</Link>



<select

value={room.status}

onChange={
(e)=>
changeStatus(
  room.id,
  e.target.value
)
}

className="border p-1 rounded"

>


<option value="READY">
READY
</option>


<option value="CLEANING">
CLEANING
</option>


<option value="DIRTY">
DIRTY
</option>


<option value="OCCUPIED">
OCCUPIED
</option>


<option value="MAINTENANCE">
MAINTENANCE
</option>


</select>


</td>

</tr>

))}

</tbody>

</Table>

</div>

  );

}