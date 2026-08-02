"use client";

import {
  PageHeader,
  SearchInput,
  Table,
  Loading,
  EmptyState,
  Pagination,
} from "@/components/ui";

import { useEffect, useState } from "react";

import Link from "next/link";

import { getUsers } from "@/services/users.service";

import RoleGuard from "@/components/RoleGuard";

export default function UsersPage() {

  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
     
    <RoleGuard
      allow={[
        "admin",
        "manager",
      ]}
    >
    <div>

      <PageHeader
  title="Users"
  description="Manage system users"
  buttonText="Add User"
  buttonHref="/dashboard/users/create"
/>

<SearchInput
  value={search}
  onChange={setSearch}
/>

      <Table
  headers={[
    "Full Name",
    "Email",
    "Phone",
    "Status",
    "Actions",
  ]}
>

        <thead className="bg-gray-100">

          <tr>

            <th className="border p-3 text-left">
              Name
            </th>

            <th className="border p-3 text-left">
              Email
            </th>

            <th className="border p-3 text-left">
              Phone
            </th>

            <th className="border p-3 text-center">
              Status
            </th>

            <th className="border p-3 text-center">
              Action
            </th>

          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user.id}>

              <td className="border p-3">
                {user.full_name}
              </td>

              <td className="border p-3">
                {user.email}
              </td>

              <td className="border p-3">
                {user.phone}
              </td>

              <td className="border p-3 text-center">

                {user.is_active ? (

                  <span className="text-green-600 font-semibold">
                    Active
                  </span>

                ) : (

                  <span className="text-red-600 font-semibold">
                    Inactive
                  </span>

                )}

              </td>

              <td className="border p-3 text-center">

                <Link
                  href={`/dashboard/users/${user.id}`}
                  className="text-blue-600"
                >
                  Edit
                </Link>

              </td>

            </tr>

          ))}

        </tbody>

      </Table>

    </div>
     </RoleGuard>
  );

}