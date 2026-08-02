import Link from "next/link";

export default function BookingSuccessPage() {
  return (

    <main
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-slate-50
      px-6
      "
    >

      <div
        className="
        max-w-xl
        w-full
        bg-white
        p-10
        rounded-2xl
        shadow
        text-center
        "
      >

        <div
          className="
          text-green-600
          text-6xl
          mb-6
          "
        >
          ✓
        </div>

        <h1
          className="
          text-4xl
          font-bold
          "
        >
          Booking Request Received
        </h1>

        <p
          className="
          mt-4
          text-slate-600
          "
        >
          Thank you for choosing
          Tabli Hotel.
        </p>

        <p
          className="
          mt-2
          text-slate-600
          "
        >
          Your reservation has been submitted
          successfully and is awaiting confirmation.
        </p>

        <div
          className="
          mt-10
          flex
          gap-4
          justify-center
          "
        >

          <Link
            href="/"
            className="
            px-6
            py-3
            bg-black
            text-white
            rounded-lg
            "
          >
            Back Home
          </Link>

          <Link
            href="/rooms"
            className="
            px-6
            py-3
            border
            rounded-lg
            "
          >
            View Rooms
          </Link>

        </div>

      </div>

    </main>

  );
}