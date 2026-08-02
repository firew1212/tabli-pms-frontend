"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  PageHeader,
  SearchInput,
  Table,
  Loading,
  EmptyState,
} from "@/components/ui";

import { getGuests } from "@/services/guests.service";

export default function GuestsPage() {
  const [guests, setGuests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  async function loadGuests() {
    try {
      const data = await getGuests();
      setGuests(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGuests();
  }, []);

  const filteredGuests = guests.filter((guest) =>
    guest.full_name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>

      <PageHeader
        title="Guests"
        description="Manage hotel guests"
        buttonText="Add Guest"
        buttonHref="/dashboard/guests/create"
      />

      <SearchInput
        value={search}
        onChange={setSearch}
      />

      {loading ? (
        <Loading />
      ) : filteredGuests.length === 0 ? (
        <EmptyState
          title="No Guests"
          description="No guests found."
          buttonText="Add Guest"
          buttonHref="/dashboard/guests/create"
        />
      ) : (
        <Table
          headers={[
            "Name",
            "Email",
            "Phone",
            "ID Number",
            "Actions",
          ]}
        >
          {filteredGuests.map((guest) => (
            <tr
              key={guest.id}
              className="border-b hover:bg-slate-50"
            >
              <td className="px-4 py-3">
                {guest.full_name}
              </td>

              <td className="px-4 py-3">
                {guest.email || "-"}
              </td>

              <td className="px-4 py-3">
                {guest.phone || "-"}
              </td>

              <td className="px-4 py-3">
                {guest.id_number || "-"}
              </td>

              <td className="px-4 py-3 space-x-3">
                <Link
                  href={`/dashboard/guests/${guest.id}`}
                  className="text-blue-600 hover:underline"
                >
                  View
                </Link>

                <Link
                  href={`/dashboard/guests/${guest.id}/edit`}
                  className="text-green-600 hover:underline"
                >
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </Table>
      )}

    </div>
  );
}