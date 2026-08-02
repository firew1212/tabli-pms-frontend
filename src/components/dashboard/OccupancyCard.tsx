"use client";


export default function OccupancyCard({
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
text-gray-500
"
>
Occupancy
</h2>


<p
className="
text-3xl
font-bold
mt-2
"
>

{
data.toFixed(2)
}%

</p>


</div>

);

}