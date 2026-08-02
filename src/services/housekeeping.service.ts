import api from "@/lib/axios";

export async function getTasks() {
  const response = await api.get("/housekeeping");
  return response.data;
}

export async function createTask(data: any) {
  const response = await api.post(
    "/housekeeping",
    data,
  );

  return response.data;
}

export async function startTask(id: string) {
  const response = await api.patch(
    `/housekeeping/${id}/start`,
  );

  return response.data;
}

export async function completeTask(id: string) {
  const response = await api.patch(
    `/housekeeping/${id}/complete`,
  );

  return response.data;
}