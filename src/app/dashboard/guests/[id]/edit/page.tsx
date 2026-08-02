"use client";


import {
 useEffect,
 useState,
} from "react";


import {
 useParams,
 useRouter,
} from "next/navigation";


import {
 getGuest,
 updateGuest,
} from "@/services/guests.service";



export default function EditGuestPage(){


const params =
useParams();


const router =
useRouter();


const id =
params.id as string;



const [form,setForm] =
useState({

full_name:"",
email:"",
phone:"",
id_number:"",

});



useEffect(()=>{


async function loadGuest(){

const data =
await getGuest(id);


setForm({

full_name:
data.full_name ?? "",

email:
data.email ?? "",

phone:
data.phone ?? "",

id_number:
data.id_number ?? "",

});


}


if(id){

loadGuest();

}


},[id]);





function handleChange(
e:React.ChangeEvent<HTMLInputElement>
){

setForm({

...form,

[e.target.name]:
e.target.value,

});


}





async function save(){

await updateGuest(
id,
form
);


alert(
"Guest updated successfully"
);


router.push(
"/dashboard/guests"
);


}




return (

<div>


<h1
className="
text-3xl
font-bold
mb-6
"
>
Edit Guest
</h1>



<div
className="
space-y-4
border
p-6
rounded
max-w-lg
"
>


<input

name="full_name"

value={form.full_name}

onChange={handleChange}

className="
border
p-2
w-full
"

/>



<input

name="email"

value={form.email}

onChange={handleChange}

className="
border
p-2
w-full
"

/>



<input

name="phone"

value={form.phone}

onChange={handleChange}

className="
border
p-2
w-full
"

/>



<input

name="id_number"

value={form.id_number}

onChange={handleChange}

className="
border
p-2
w-full
"

/>




<button

onClick={save}

className="
bg-black
text-white
px-5
py-2
rounded
"

>

Update Guest

</button>



</div>


</div>

);


}