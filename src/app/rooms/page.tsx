import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";

import RoomCard from "@/components/public/RoomCard";

import { getRooms } from "@/services/rooms.service";


export default async function RoomsPage() {


  const rooms =
    await getRooms();


  return (

    <>

      <Header />


      <main
        className="
        max-w-7xl
        mx-auto
        px-6
        py-20
        "
      >

        <h1
          className="
          text-5xl
          font-bold
          "
        >
          Our Rooms
        </h1>


        <p
          className="
          mt-4
          text-gray-600
          "
        >
          Choose the perfect room for your stay.
        </p>


        <div
          className="
          mt-12
          grid
          gap-8
          md:grid-cols-2
          lg:grid-cols-3
          "
        >

          {
            rooms.map(
              (room:any)=>(

                <RoomCard
                  key={room.id}
                  room={room}
                />

              )
            )
          }

        </div>


      </main>


      <Footer />

    </>

  );
}