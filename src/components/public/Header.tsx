"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Link
          href="/"
          className="text-2xl font-bold text-slate-900"
        >
          Tabli Hotel
        </Link>

        <nav className="flex items-center gap-8">

          <Link
            href="/"
            className="text-slate-700 hover:text-black"
          >
            Home
          </Link>

          <Link
            href="/rooms"
            className="text-slate-700 hover:text-black"
          >
            Rooms
          </Link>

          <Link
            href="/about"
            className="text-slate-700 hover:text-black"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-slate-700 hover:text-black"
          >
            Contact
          </Link>

          <Link
            href="/login"
            className="rounded-lg bg-black px-5 py-2 text-white hover:bg-slate-800"
          >
            Login
          </Link>

        </nav>

      </div>

    </header>
  );
}