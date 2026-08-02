"use client";


import {
 useEffect,
 useState,
} from "react";


import {
 useParams,
} from "next/navigation";


import {
 getGuest,
} from "@/services/guests.service";



export default function GuestDetailsPage(){


const params =
useParams();


const id =
params.id as string;



const [guest,setGuest] =
useState<any>(null);



useEffect(()=>{


async function load(){

const data =
await getGuest(id);

setGuest(data);

}


if(id){

load();

}


},[id]);



if(!guest){

return (
<p>
Loading...
</p>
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

Guest Details

</h1>



<div
className="
border
p-6
rounded
space-y-3
"
>


<p>
<strong>Name:</strong>
{" "}
{guest.full_name}
</p>


<p>
<strong>Email:</strong>
{" "}
{guest.email || "-"}
</p>


<p>
<strong>Phone:</strong>
{" "}
{guest.phone || "-"}
</p>


<p>
<strong>ID Number:</strong>
{" "}
{guest.id_number || "-"}
</p>


<p>
<strong>Created:</strong>
{" "}
{new Date(
guest.created_at
).toLocaleDateString()
}
</p>



</div>


</div>

);


}