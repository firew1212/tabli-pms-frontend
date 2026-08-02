"use client";

import { useRouter } from "next/navigation";

import UserForm from "@/components/users/UserForm";

import { createUser } from "@/services/users.service";

export default function CreateUserPage() {

  const router = useRouter();

  async function handleCreate(
    data: any,
  ) {

    try {

      await createUser(data);

      alert("User created successfully.");

      router.push("/dashboard/users");

    } catch (error) {

      console.error(error);

      alert("Failed to create user.");

    }

  }

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">

        Create User

      </h1>

      <UserForm
        onSubmit={handleCreate}
      />

    </div>

  );

}