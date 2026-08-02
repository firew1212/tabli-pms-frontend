"use client";


import {
 useRouter,
} from "next/navigation";


import ReservationForm
from "@/components/reservations/ReservationForm";


import {
 createReservation,
} from "@/services/reservations.service";



export default function CreateReservationPage(){


const router =
useRouter();



async function save(data:any){

try{


await createReservation(data);


alert(
"Reservation created successfully"
);


router.push("/dashboard/reservations");



}catch (error: any) {

  console.error("Backend Error:", error.response?.data);

  alert(JSON.stringify(error.response?.data, null, 2));

}


}



return (

<div>


<ReservationForm

onSubmit={save}

/>


</div>

);


}