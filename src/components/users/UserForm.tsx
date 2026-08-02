"use client";

import { useEffect, useState } from "react";
import { getRoles } from "@/services/roles.service";

interface Props {

  initialData?: any;

  onSubmit: (
    data: any,
  ) => Promise<void>;

}

export default function UserForm({

  initialData,

  onSubmit,

}: Props) {

  const [roles,setRoles] =
    useState<any[]>([]);

  const [form,setForm] =
    useState({

      full_name:"",
      email:"",
      password:"",
      phone:"",
      role_id:"",

    });

  useEffect(()=>{

    loadRoles();

  },[]);

  useEffect(()=>{

    if(initialData){

      setForm({

        full_name:
          initialData.full_name,

        email:
          initialData.email,

        password:"",
        phone:
          initialData.phone ?? "",

        role_id:
          initialData.role_id ?? "",

      });

    }

  },[initialData]);

  async function loadRoles(){

    const data =
      await getRoles();

    setRoles(data);

  }

  function handleChange(
    e:any,
  ){

    setForm({

      ...form,

      [e.target.name]:
      e.target.value,

    });

  }

  async function submit(
    e:any,
  ){

    e.preventDefault();

    await onSubmit(form);

  }

  return(

<form
onSubmit={submit}
className="space-y-4 max-w-xl"
>

<input
name="full_name"
value={form.full_name}
onChange={handleChange}
placeholder="Full Name"
className="w-full border p-2 rounded"
/>

<input
name="email"
value={form.email}
onChange={handleChange}
placeholder="Email"
className="w-full border p-2 rounded"
/>

<input
name="password"
type="password"
value={form.password}
onChange={handleChange}
placeholder="Leave blank to keep current password"
className="w-full border p-2 rounded"
/>

<input
name="phone"
value={form.phone}
onChange={handleChange}
placeholder="Phone"
className="w-full border p-2 rounded"
/>

<select
name="role_id"
value={form.role_id}
onChange={handleChange}
className="w-full border p-2 rounded"
>

<option value="">
Select Role
</option>

{roles.map(role=>(

<option
key={role.id}
value={role.id}
>

{role.name}

</option>

))}

</select>

<button
className="
bg-blue-600
text-white
px-6
py-2
rounded
"
>

Save

</button>

</form>

  );

}