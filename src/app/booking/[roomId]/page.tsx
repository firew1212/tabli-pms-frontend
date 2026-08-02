"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { publicBook }
from "@/services/booking.service";

export default function BookingPage() {

  const params = useParams();

  const roomId = Number(params.roomId); 

  const router = useRouter();

  const [loading,setLoading] =
    useState(false);

  const [form,setForm] =
    useState({

      full_name:"",
      email:"",
      phone:"",
      check_in:"",
      check_out:"",

    });


  async function submit(
    e:React.FormEvent,
  ){

    e.preventDefault();

    try{

      setLoading(true);

      await publicBook({

        ...form,

        room_id: roomId,

      });

      alert(
        "Reservation submitted successfully.",
      );

      router.push("/");

    }catch{

      alert(
        "Booking failed.",
      );

    }finally{

      setLoading(false);

    }

  }


  return(

    <main
      className="
      max-w-xl
      mx-auto
      py-20
      px-6
      "
    >

      <h1
        className="
        text-4xl
        font-bold
        mb-8
        "
      >
        Book Your Room
      </h1>


      <form
        onSubmit={submit}
        className="space-y-5"
      >

        <input
          placeholder="Full Name"
          className="border p-3 w-full rounded"
          value={form.full_name}
          onChange={(e)=>
            setForm({
              ...form,
              full_name:e.target.value,
            })
          }
          required
        />


        <input
          type="email"
          placeholder="Email"
          className="border p-3 w-full rounded"
          value={form.email}
          onChange={(e)=>
            setForm({
              ...form,
              email:e.target.value,
            })
          }
          required
        />


        <input
          placeholder="Phone"
          className="border p-3 w-full rounded"
          value={form.phone}
          onChange={(e)=>
            setForm({
              ...form,
              phone:e.target.value,
            })
          }
          required
        />


        <label>
          Check In
        </label>

        <input
          type="date"
          className="border p-3 w-full rounded"
          value={form.check_in}
          onChange={(e)=>
            setForm({
              ...form,
              check_in:e.target.value,
            })
          }
          required
        />


        <label>
          Check Out
        </label>

        <input
          type="date"
          className="border p-3 w-full rounded"
          value={form.check_out}
          onChange={(e)=>
            setForm({
              ...form,
              check_out:e.target.value,
            })
          }
          required
        />


        <button
          disabled={loading}
          className="
          w-full
          bg-black
          text-white
          p-3
          rounded
          "
        >

          {
            loading
            ? "Booking..."
            : "Confirm Reservation"
          }

        </button>

      </form>

    </main>

  );

}