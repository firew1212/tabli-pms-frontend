"use client";


import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";


import RoomForm
from "@/app/dashboard/rooms/RoomForm";


import {
 getRoom,
 updateRoom,
} from "@/services/rooms.service";

import {
 updateRoomStatus
} from "@/services/rooms.service";



export default function EditRoomPage(){


const {id}=useParams();

const router=useRouter();


const [room,setRoom]=
useState<any>(null);



useEffect(()=>{

 loadRoom();

},[]);



async function loadRoom(){

 const data =
 await getRoom(
   id as string
 );

 setRoom(data);

}



async function save(
 data:any,
){

 await updateRoom(
   id as string,
   data,
 );


 alert(
  "Room updated successfully"
 );


 router.push(
  "/dashboard/rooms"
 );


}




if(!room){

 return <p>Loading...</p>;

}



return (

<div>


<h1 className="
text-3xl
font-bold
mb-6
">

Edit Room

</h1>


<RoomForm

initialData={room}

onSubmit={save}

/>


</div>

);


}