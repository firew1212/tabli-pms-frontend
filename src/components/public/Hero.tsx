import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-slate-100">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-24">

        <div className="max-w-xl">

          <p className="mb-3 text-lg text-blue-600">
            Welcome to
          </p>

          <h1 className="mb-6 text-6xl font-bold">
            TABLI Hotel
          </h1>

          <p className="mb-8 text-lg text-slate-600">
            Experience business comfort,
            luxury accommodation,
            and exceptional hospitality.
          </p>

          <div className="flex gap-4">

            <Link
              href="/rooms"
              className="rounded-lg bg-black px-6 py-3 text-white"
            >
              Book Now
            </Link>

            <Link
              href="/rooms"
              className="rounded-lg border border-black px-6 py-3"
            >
              Explore Rooms
            </Link>

          </div>

        </div>

        <div>

          <img
            src="../../hero.jpg"
            alt="Hotel"
            className="h-[450px] w-[600px] rounded-2xl object-cover shadow-xl"
          />

        </div>

      </div>

    </section>
  );
}