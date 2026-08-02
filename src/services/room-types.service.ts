import api from "@/lib/axios";

export async function getRoomTypes() {
  const response = await api.get("/rooms/types");
  return response.data;
}