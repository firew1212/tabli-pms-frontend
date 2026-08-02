import Link from "next/link";

type Props = {
  room: any;
};


export default function RoomCard({
  room,
}: Props) {

  return (

    <div
      className="
      rounded-xl
      border
      bg-white
      overflow-hidden
      shadow-sm
      "
    >

      <img
  src={
    `/rooms/${room.room_types?.name
      ?.toLowerCase()
      .replaceAll(" ", "-")
    }.jpg`
  }
  alt={room.room_types?.name || "Hotel room"}
  className="
  h-56
  w-full
  object-cover
  "
/>


      <div className="p-6">


        <h2
          className="
          text-2xl
          font-bold
          "
        >
          {room.room_types?.name}
        </h2>


        <p className="mt-2 text-gray-600">
          Room Number:
          {room.room_number}
        </p>


        <p className="mt-2">
          Status:
          <span className="ml-2 font-semibold">
            {room.status}
          </span>
        </p>


        <p className="mt-4 text-xl font-bold">
          ${room.room_types?.base_price}
        </p>


      </div>

      <Link
  href={`/booking/${room.id}`}
  className="
  mt-6
  block
  rounded-lg
  bg-black
  px-4
  py-3
  text-center
  text-white
  "
>
  Book Now
</Link>

    </div>

  );

}