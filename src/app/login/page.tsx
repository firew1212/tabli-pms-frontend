"use client";

import { useState } from "react";
import { login } from "@/services/auth.service";
import { useRouter } from "next/navigation";


export default function LoginPage() {

  const router = useRouter();


  const [email,setEmail] =
    useState("");

  const [password,setPassword] =
    useState("");

  const [loading,setLoading] =
    useState(false);


 const handleSubmit = async (
  e: React.FormEvent,
) => {
  e.preventDefault();

  try {
    setLoading(true);

    console.log("Email:", email);
    console.log("Password:", password);

    const data = await login(
      email,
      password,
    );

    console.log("Login Response:", data);

    localStorage.setItem(
      "token",
      data.access_token,
    );

    const user = data.user;

switch (user) {
  case "admin":
    router.push("/dashboard");
    break;

  case "manager":
    router.push("/dashboard");
    break;

  case "receptionist":
    router.push("/dashboard/reservations");
    break;

  case "housekeeping":
    router.push("/dashboard/housekeeping");
    break;

  case "maintenance":
    router.push("/dashboard/maintenance");
    break;

  case "cashier":
    router.push("/dashboard/payments");
    break;

  default:
    router.push("/dashboard");
}

  } catch (error: any) {

    console.log("Login Error:", error);

    console.log(
      "Response:",
      error.response?.data,
    );

    alert("Invalid email or password");

  } finally {
    setLoading(false);
  }
};


  return (

    <main
      className="
      min-h-screen
      flex
      items-center
      justify-center
      "
    >

      <form
        onSubmit={handleSubmit}
        className="
        w-96
        space-y-5
        border
        p-8
        rounded
        "
      >

        <h1
          className="
          text-2xl
          font-bold
          "
        >
          Tabli Hotel Login
        </h1>


        <input
          className="
          border
          p-2
          w-full
          "
          type="email"
          placeholder="Email"
          value={email}
          onChange={
            e =>
            setEmail(e.target.value)
          }
          required
        />


        <input
          className="
          border
          p-2
          w-full
          "
          type="password"
          placeholder="Password"
          value={password}
          onChange={
            e =>
            setPassword(e.target.value)
          }
          required
        />


        <button
          className="
          bg-black
          text-white
          p-2
          w-full
          rounded
          "
          disabled={loading}
        >

          {
            loading
            ? "Loading..."
            : "Login"
          }

        </button>


      </form>

    </main>

  );
}