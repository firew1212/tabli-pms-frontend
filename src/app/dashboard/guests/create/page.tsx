"use client";


import { useRouter } 
from "next/navigation";


import GuestForm 
from "@/components/guests/GuestForm";


import {
 createGuest,
} from "@/services/guests.service";



export default function CreateGuestPage(){


const router =
useRouter();



async function saveGuest(
 data:any
){

try{


await createGuest(data);


alert(
"Guest created successfully"
);



router.push(
"/dashboard/guests"
);



}catch(error){

console.error(error);

alert(
"Failed to create guest"
);

}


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

Create Guest

</h1>



<GuestForm

onSubmit={saveGuest}

/>


</div>

);


}