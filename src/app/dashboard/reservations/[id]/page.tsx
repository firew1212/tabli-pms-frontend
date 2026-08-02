"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
  getReservation,
  checkInReservation,
  checkOutReservation,
} from "@/services/reservations.service";
export default function ReservationDetailsPage() {

  const params = useParams();

  const id = params.id as string;

  const [reservation, setReservation] =
    useState<any>(null);

  useEffect(() => {

    async function load() {

      const data =
        await getReservation(id);

      setReservation(data);

    }

    if (id) {

      load();

    }

  }, [id]);

  async function checkIn() {

  try {

    await checkInReservation(id);

    alert(
      "Guest checked in successfully",
    );

    const data =
      await getReservation(id);

    setReservation(data);

  } catch (error) {

    console.error(error);

    alert(
      "Check-in failed",
    );

  }

}

async function checkOut() {

  try {

    await checkOutReservation(id);

    alert(
      "Guest checked out successfully",
    );

    const data =
      await getReservation(id);

    setReservation(data);

  } catch (error) {

    console.error(error);

    alert(
      "Check-out failed",
    );

  }

}

  if (!reservation) {

    return <p>Loading...</p>;

  }

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">

        Reservation Details

      </h1>

      <div className="border rounded p-6 space-y-3">

        <p>

          <strong>Guest:</strong>{" "}

          {reservation.guests.full_name}

        </p>

        <p>

          <strong>Room:</strong>{" "}

          {reservation.rooms.room_number}

        </p>

        <p>

          <strong>Check In:</strong>{" "}

          {reservation.check_in}

        </p>

        <p>

          <strong>Check Out:</strong>{" "}

          {reservation.check_out}

        </p>

        <p>

          <strong>Status:</strong>{" "}

          {reservation.status}

        </p>

       

      </div>

       {reservation.status === "CONFIRMED" && (

<button
  onClick={checkIn}
  className="
  mt-6
  bg-green-600
  text-white
  px-5
  py-2
  rounded
  "
>

Check In

</button>

              )}

         {reservation.status === "CHECKED_IN" && (

<button
  onClick={checkOut}
  className="
  mt-3
  bg-red-600
  text-white
  px-5
  py-2
  rounded
  "
>

Check Out

</button>

            )}

    </div>

  );

}