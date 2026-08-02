"use client";


import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
} from "recharts";



export default function RevenueChart({
data
}:any){


return (

<div
className="
bg-white
p-6
rounded
shadow
"
>


<h2
className="
text-xl
font-bold
mb-4
"
>
Monthly Revenue
</h2>



<ResponsiveContainer
width="100%"
height={300}
>


<BarChart
data={data}
>


<XAxis
dataKey="month"
/>


<YAxis />


<Tooltip />


<Bar
dataKey="revenue"
/>


</BarChart>


</ResponsiveContainer>


</div>

);


}