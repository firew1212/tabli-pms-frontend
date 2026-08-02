"use client";

import { useState } from "react";


interface Props {

  onSubmit: (
    data:any
  ) => Promise<void>;

}



export default function GuestForm({
  onSubmit,
}:Props){


const [form,setForm] =
useState({

  full_name:"",
  email:"",
  phone:"",
  id_number:"",

});



function handleChange(
 e:React.ChangeEvent<HTMLInputElement>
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

 await onSubmit(form);

}



return (

<form
onSubmit={submit}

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

placeholder="Full Name"

value={form.full_name}

onChange={handleChange}

className="
border
p-2
w-full
"

required

/>



<input

name="email"

type="email"

placeholder="Email"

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

placeholder="Phone"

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

placeholder="ID Number"

value={form.id_number}

onChange={handleChange}

className="
border
p-2
w-full
"

/>



<button

className="
bg-black
text-white
px-5
py-2
rounded
"

>

Create Guest

</button>


</form>

);

}