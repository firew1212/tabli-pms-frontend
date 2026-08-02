import api from "@/lib/axios";


// ===============================
// GET ALL GUESTS
// ===============================
export async function getGuests() {

  const response =
    await api.get("/guests");

  return response.data;

}



// ===============================
// GET ONE GUEST
// ===============================
export async function getGuest(
  id: string,
) {

  const response =
    await api.get(
      `/guests/${id}`,
    );

  return response.data;

}



// ===============================
// CREATE GUEST
// ===============================
export async function createGuest(
  data: {
    full_name: string;
    email?: string;
    phone?: string;
    id_number?: string;
  },
) {

  const response =
    await api.post(
      "/guests",
      data,
    );

  return response.data;

}



// ===============================
// UPDATE GUEST
// ===============================
export async function updateGuest(
  id: string,
  data: {
    full_name?: string;
    email?: string;
    phone?: string;
    id_number?: string;
  },
) {

  const response =
    await api.patch(
      `/guests/${id}`,
      data,
    );

  return response.data;

}