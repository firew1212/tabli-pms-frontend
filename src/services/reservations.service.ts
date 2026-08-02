import api from "@/lib/axios";


// ===============================
// GET ALL RESERVATIONS
// ===============================

export async function getReservations(){

  const response =
    await api.get("/reservations");

  return response.data;

}



// ===============================
// GET ONE RESERVATION
// ===============================

export async function getReservation(
  id:string,
){

  const response =
    await api.get(
      `/reservations/${id}`,
    );

  return response.data;

}



// ===============================
// CREATE RESERVATION
// ===============================

export async function createReservation(
  data:{
    guest_id:string;
    room_id:number;
    check_in:string;
    check_out:string;
    status?:string;
  }
){

  const response =
    await api.post(
      "/reservations",
      data,
    );

  return response.data;

}

export async function checkInReservation(
  id: string,
) {

  const response =
    await api.patch(
      `/reservations/${id}/check-in`,
    );

  return response.data;

}

export async function checkOutReservation(
  id: string,
) {

  const response =
    await api.patch(
      `/reservations/${id}/check-out`,
    );

  return response.data;

}