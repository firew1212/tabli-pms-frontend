import { jwtDecode } from "jwt-decode";

export function getUserRole() {
  if (typeof window === "undefined") {
    return null;
  }

  const token = localStorage.getItem("token");

  if (!token) {
    return null;
  }

  try {
    const decoded: any = jwtDecode(token);

    return decoded.roles?.[0] ?? null;

  } catch {

    return null;

  }
}