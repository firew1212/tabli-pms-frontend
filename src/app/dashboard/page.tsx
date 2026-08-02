"use client";


import {
  useEffect,
  useState,
} from "react";


import api from "@/lib/axios";

import RevenueChart
from "@/components/dashboard/RevenueChart";

import OccupancyCard
from "@/components/dashboard/OccupancyCard";
import ReservationTrendChart
from "@/components/dashboard/ReservationTrendChart";



export default function DashboardPage() {


const [stats,setStats]
=
useState<any>(null);



const [todayRevenue,setTodayRevenue]
=
useState(0);

const [revenueChart,setRevenueChart]
=
useState([]);

const [occupancy,setOccupancy]
=
useState(0);


const [reservationTrend,setReservationTrend]
=
useState([]);

useEffect(()=>{

loadDashboard();

},[]);



async function loadDashboard(){

try{

console.log("Loading dashboard...");


const statsResponse =
await api.get(
"/dashboard/stats"
);


console.log(
"Stats:",
statsResponse.data
);



const revenueResponse =
await api.get(
"/dashboard/today-revenue"
);

const occupancyResponse =
await api.get(
"/dashboard/occupancy"
);


setOccupancy(
occupancyResponse.data.occupancyRate
);



const reservationResponse =
await api.get(
"/dashboard/reservation-trend"
);


setReservationTrend(
reservationResponse.data.chart
);

console.log(
"Today Revenue:",
revenueResponse.data
);



setStats(
statsResponse.data
);


setTodayRevenue(
revenueResponse.data.todayRevenue
);



}catch(error:any){


console.error(
"Dashboard Error:",
error.response?.data || error
);


}

}



if(!stats){

return (

<div>

Loading dashboard...

</div>

);

}



return (

<div>


<h1
className="
text-3xl
font-bold
mb-6
"
>

Dashboard

</h1>



<div
className="
grid
grid-cols-1
md:grid-cols-3
gap-6
"
>


<Card

title="Today Revenue"

value={`${todayRevenue} ETB`}

/>



<Card

title="Total Rooms"

value={stats.totalRooms}

/>



<Card

title="Occupied Rooms"

value={stats.occupiedRooms}

/>



<Card

title="Available Rooms"

value={stats.availableRooms}

/>



<Card

title="Guests"

value={stats.totalGuests}

/>



<Card

title="Reservations"

value={stats.totalReservations}

/>



<Card

title="Invoices"

value={stats.totalInvoices}

/>



<Card

title="Orders"

value={stats.totalOrders}

/>



<Card

title="Maintenance"

value={stats.maintenanceOpen}

/>

<RevenueChart
data={revenueChart}
/>

<OccupancyCard
data={occupancy}
/>

<ReservationTrendChart

data={reservationTrend}

/>


</div>


</div>

);

}





function Card({
title,
value,
}:{
title:string;
value:any;
}){


return (

<div

className="
bg-white
shadow
rounded
p-6
border
"

>


<h3
className="
text-gray-500
text-sm
"
>

{title}

</h3>


<p
className="
text-3xl
font-bold
mt-2
"
>

{value}

</p>


</div>

);


}