"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {

  const router = useRouter();

  function logout() {

    localStorage.removeItem("token");

    router.replace("/login");

  }

  return (
    <button onClick={logout}>
      Logout
    </button>
  );
}