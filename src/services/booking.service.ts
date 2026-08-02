import { useParams } from "next/navigation";

const API =
  process.env.NEXT_PUBLIC_API_URL;

export async function publicBook(data: {
  full_name: string;
  email: string;
  phone: string;
  room_id: number;
  check_in: string;
  check_out: string;
}) {

  const response = await fetch(
    `${API}/reservations/public-book`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    throw new Error(
      "Booking failed",
    );
  }

  return response.json();
}