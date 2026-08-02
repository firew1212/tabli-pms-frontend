"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  getGuests,
} from "@/services/guests.service";

import {
  getRooms,
} from "@/services/rooms.service";


interface Props {

  onSubmit:(data:any)=>Promise<void>;

}


export default function ReservationForm({
  onSubmit,
}:Props){


const [guests,setGuests]=
useState<any[]>([]);


const [rooms,setRooms]=
useState<any[]>([]);



const [form, setForm] = useState({
  guest_id: "",
  room_id: "",
  check_in: "",
  check_out: "",
  status: "PENDING",
});



useEffect(()=>{


async function load(){

const guestData =
await getGuests();


const roomData =
await getRooms();


setGuests(guestData);

setRooms(roomData);

}


load();


},[]);





function change(
e:React.ChangeEvent<
HTMLInputElement |
HTMLSelectElement
>
){

setForm({

...form,

[e.target.name]:
e.target.value,

});

}





async function submit(
 e:React.FormEvent
){

 e.preventDefault();


console.log("Reservation Data:", {

 ...form,

 room_id:Number(form.room_id),

});

console.log({
  ...form,
  room_id: Number(form.room_id),
});

await onSubmit({

 ...form,

 room_id:Number(form.room_id),

 });

}


return (

console.log("Reservation Data", {
  guest_id: form.guest_id,
  room_id: Number(form.room_id),
  check_in: form.check_in,
  check_out: form.check_out,
  status: form.status,
}),

<form



onSubmit={submit}

className="
border
p-6
rounded
space-y-4
max-w-lg
"


>


<h2
className="
text-xl
font-bold
"
>
Create Reservation
</h2>



<select

name="guest_id"

value={form.guest_id}

onChange={change}

className="
border
p-2
w-full
"

required

>


<option value="">
Select Guest
</option>


{

guests.map((g)=>(

<option
key={g.id}
value={g.id}
>

{g.full_name}

</option>

))

}


</select>




<select

name="room_id"

value={form.room_id}

onChange={change}

className="
border
p-2
w-full
"

required

>


<option value="">
Select Room
</option>


{

rooms.map((r)=>(

<option

key={r.id}

value={r.id}

>

Room {r.room_number}

</option>


))

}


</select>




<label>
Check In
</label>


<input

type="datetime-local"

name="check_in"

value={form.check_in}

onChange={change}

className="
border
p-2
w-full
"

required

/>



<label>
Check Out
</label>


<input

type="datetime-local"

name="check_out"

value={form.check_out}

onChange={change}

className="
border
p-2
w-full
"

required

/>



<select
  name="status"
  value={form.status}
  onChange={change}
  className="border p-2 w-full"
>
  <option value="PENDING">PENDING</option>
  <option value="CONFIRMED">CONFIRMED</option>
  <option value="CHECKED_IN">CHECKED_IN</option>
  <option value="CHECKED_OUT">CHECKED_OUT</option>
  <option value="CANCELLED">CANCELLED</option>
</select>


<button

className="
bg-black
text-white
px-5
py-2
rounded
"

>

Create Reservation

</button>



</form>

);


}