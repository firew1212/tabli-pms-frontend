"use client";

import {
  PageHeader,
  SearchInput,
  Table,
  Loading,
  EmptyState,
  Pagination,
} from "@/components/ui";
import {
 useEffect,
 useState,
} from "react";


import Link from "next/link";


import {
 getReservations,
} from "@/services/reservations.service";

import {
  checkOutReservation,
 
} from "@/services/reservations.service";

import RoleGuard from "@/components/RoleGuard";

export default function ReservationsPage(){


const [reservations,setReservations]
=
useState<any[]>([]);
const [search, setSearch] = useState("");


async function load(){

 const data =
 await getReservations();

 setReservations(data);

}

async function checkOut(id: string) {

  try {

    await checkOutReservation(id);

    alert("Guest checked out successfully");

    await load();

  } catch (error) {

    console.error(error);

    alert("Check-out failed");

  }

}

useEffect(()=>{

 load();

},[]);



return (
<RoleGuard
allow={[
"admin",
"manager",
"receptionist",
]}
>
 
<div>


<PageHeader
  title="Reservations"
  description="Manage reservations"
  buttonText="New Reservation"
  buttonHref="/dashboard/reservations/create"
/>

<SearchInput
  value={search}
  onChange={setSearch}
/>



<Table
  headers={[
    "Guest",
    "Room",
    "Check In",
    "Check Out",
    "Status",
    "Actions",
  ]}
>


<thead>

<tr>

<th className="border p-3">
Guest
</th>


<th className="border p-3">
Room
</th>


<th className="border p-3">
Check In
</th>


<th className="border p-3">
Check Out
</th>


<th className="border p-3">
Status
</th>
<th className="border p-3">
  Action
</th>


</tr>

</thead>



<tbody>


{
reservations.map((item)=>(


<tr key={item.id}>


<td className="border p-3">

{item.guest_id}

</td>


<td className="border p-3">

{item.room_id}

</td>


<td className="border p-3">

{item.check_in}

</td>


<td className="border p-3">

{item.check_out}

</td>


<td className="border p-3">

{item.status}

</td>

<td className="border p-3">

  <div className="flex gap-2">

    <Link
      href={`/dashboard/reservations/${item.id}`}
      className="text-blue-600"
    >
      View
    </Link>

    {item.status === "CHECKED_IN" && (

      <button

        onClick={() => checkOut(item.id)}

        className="
        bg-red-600
        text-white
        px-3
        py-1
        rounded
        "

      >

        Check Out

      </button>

    )}
    {item.status === "CHECKED_IN" && (

<button

onClick={() =>
checkOut(item.id)
}

className="
bg-red-600
text-white
px-3
py-1
rounded
"

>

Check Out

</button>

)}

  </div>

</td>


</tr>


))
}


</tbody>



</Table>


</div>

</RoleGuard>

);


}