export const sidebarByRole: Record<string, string[]> = {
  admin: [
    "dashboard",
    "users",
    "rooms",
    "guests",
    "reservations",
    "checkin",
    "housekeeping",
    "orders",
    "payments",
    "maintenance",
    "invoices",
    "reports",
  ],

  manager: [
    "dashboard",
    "rooms",
    "guests",
    "reservations",
    "housekeeping",
    "orders",
    "payments",
    "maintenance",
    "invoices",
    "reports",
  ],

  receptionist: [
    "dashboard",
    "guests",
    "rooms",
    "reservations",
    "checkin",
  ],

  cashier: [
    "dashboard",
    "payments",
    "invoices",
    "orders",
  ],

  housekeeping: [
    "dashboard",
    "housekeeping",
  ],

  maintenance: [
    "dashboard",
    "maintenance",
  ],
};