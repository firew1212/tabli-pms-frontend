"use client";

import { useEffect,useState } from "react";

import { useParams,useRouter } from "next/navigation";

import UserForm from "@/components/users/UserForm";

import {

getUser,
updateUser,

} from "@/services/users.service";

export default function EditUserPage(){

const {id}=useParams();

const router=useRouter();

const [user,setUser]=
useState<any>();

useEffect(()=>{

loadUser();

},[]);

async function loadUser(){

const data=
await getUser(
id as string
);

setUser(data);

}

async function save(
form:any,
){

await updateUser(
id as string,
form,
);

alert(
"User updated."
);

router.push(
"/dashboard/users"
);

}

if(!user){

return <p>Loading...</p>;

}

return(

<div>

<h1
className="
text-3xl
font-bold
mb-6
"
>

Edit User

</h1>

<UserForm

initialData={user}

onSubmit={save}

/>

</div>

);

}