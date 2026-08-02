import api from "@/lib/axios";


const API =
  process.env.NEXT_PUBLIC_API_URL;


export async function getRooms() {

  const response = await fetch(
    `${API}/rooms`,
    {
      cache: "no-store",
    }
  );


  if (!response.ok) {
    throw new Error(
      "Failed to fetch rooms"
    );
  }


  return response.json();

}


export async function getRoom(id:string) {

  const response =
    await api.get(`/rooms/${id}`);

  return response.data;

}


export async function createRoom(data:any) {

  const response =
    await api.post(
      "/rooms",
      data,
    );

  return response.data;

}


export async function updateRoom(
  id:string,
  data:any,
) {

  const response =
    await api.patch(
      `/rooms/${id}`,
      data,
    );

  return response.data;

}

export async function updateRoomStatus(
 id:string,
 status:string,
){

const response =
 await api.patch(
  `/rooms/${id}/status`,
  {
    status,
  },
 );

return response.data;

}