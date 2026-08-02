"use client";

import Link from "next/link";
import { jwtDecode } from "jwt-decode";

import { sidebarByRole } from "@/lib/sidebar";

const links = [
  { key: "dashboard", label: "Dashboard", href: "/dashboard" },
  { key: "users", label: "Users", href: "/dashboard/users" },
  { key: "rooms", label: "Rooms", href: "/dashboard/rooms" },
  { key: "guests", label: "Guests", href: "/dashboard/guests" },
  { key: "reservations", label: "Reservations", href: "/dashboard/reservations" },
  // { key: "checkin", label: "Check-In / Out", href: "/dashboard/checkin" },
  // { key: "housekeeping", label: "Housekeeping", href: "/dashboard/housekeeping" },
  // { key: "orders", label: "Restaurant / POS", href: "/dashboard/orders" },
  // { key: "payments", label: "Payments", href: "/dashboard/payments" },
  // { key: "maintenance", label: "Maintenance", href: "/dashboard/maintenance" },
  { key: "invoices", label: "Invoices", href: "/dashboard/invoices" },
  // { key: "reports", label: "Reports", href: "/dashboard/reports" },
];

export default function Sidebar() {
  const token = localStorage.getItem("token");

  let role = "receptionist";

  if (token) {
    const decoded: any = jwtDecode(token);
    role = decoded.roles?.[0] || "receptionist";
  }

  const allowed = sidebarByRole[role] || [];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white">
      <div className="border-b border-slate-700 p-6 text-2xl font-bold">
        Tabli PMS
      </div>

      <nav className="space-y-2 p-4">
        {links
          .filter((l) => allowed.includes(l.key))
          .map((l) => (
            <Link
              key={l.key}
              href={l.href}
              className="block rounded p-2 hover:bg-slate-700"
            >
              {l.label}
            </Link>
          ))}
      </nav>
    </aside>
  );
}