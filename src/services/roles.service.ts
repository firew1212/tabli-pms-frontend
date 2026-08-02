import api from "@/lib/axios";

export async function getRoles() {
  const response = await api.get("/roles");
  return response.data;
}