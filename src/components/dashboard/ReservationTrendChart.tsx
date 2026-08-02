"use client";


import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";



export default function ReservationTrendChart({
  data,
}:any){


return (

<div
className="
bg-white
p-6
rounded
shadow
mt-6
"
>


<h2
className="
text-xl
font-bold
mb-4
"
>

Reservation Trend

</h2>



<ResponsiveContainer
width="100%"
height={300}
>


<LineChart
data={data}
>


<XAxis
dataKey="month"
/>


<YAxis />


<Tooltip />


<Line

type="monotone"

dataKey="reservations"

strokeWidth={3}

/>


</LineChart>


</ResponsiveContainer>


</div>

);


}