import api from "@/lib/axios";

export async function getUsers() {
  const response = await api.get("/users");
  return response.data;
}

export async function getUser(id: string) {
  const response = await api.get(`/users/${id}`);
  return response.data;
}

export async function createUser(data: any) {
  const response = await api.post("/users", data);
  return response.data;
}

export async function updateUser(
  id: string,
  data: any,
) {
  const response = await api.patch(
    `/users/${id}`,
    data,
  );

  return response.data;
}

export async function deactivateUser(
  id: string,
) {
  const response = await api.patch(
    `/users/${id}/deactivate`,
  );

  return response.data;
}