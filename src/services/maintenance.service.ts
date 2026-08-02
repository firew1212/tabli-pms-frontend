import api from "@/lib/axios";

export async function getMaintenance() {
  const response = await api.get("/maintenance");
  return response.data;
}

export async function createMaintenance(data: any) {
  const response = await api.post("/maintenance", data);
  return response.data;
}

export async function startMaintenance(id: string) {
  const response = await api.patch(`/maintenance/${id}/start`);
  return response.data;
}

export async function completeMaintenance(id: string) {
  const response = await api.patch(`/maintenance/${id}/complete`);
  return response.data;
}