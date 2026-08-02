import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid grid-cols-3 gap-12">

          <div>

            <h2 className="mb-4 text-2xl font-bold">
              Tabli Hotel
            </h2>

            <p className="text-slate-400">
              Business Hotel &
              Property Management System.
            </p>

          </div>

          <div>

            <h3 className="mb-4 font-semibold">
              Quick Links
            </h3>

            <div className="space-y-2">

              <Link href="/">Home</Link>

              <br />

              <Link href="/rooms">Rooms</Link>

              <br />

              <Link href="/about">About</Link>

              <br />

              <Link href="/contact">Contact</Link>

            </div>

          </div>

          <div>

            <h3 className="mb-4 font-semibold">
              Contact
            </h3>

            <p>Addis Ababa, Ethiopia</p>

            <p>+251 900 000 000</p>

            <p>info@tablihotel.com</p>

          </div>

        </div>

        <hr className="my-8 border-slate-700" />

        <p className="text-center text-slate-500">
          © 2026 Tabli Hotel.
          All rights reserved.
        </p>

      </div>

    </footer>
  );
}