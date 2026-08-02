"use client";


import { useEffect,useState } from "react";

import {
 getInvoices,
} from "@/services/invoices.service";



export default function InvoicesPage(){


const [invoices,setInvoices]
=
useState<any[]>([]);



useEffect(()=>{

loadInvoices();

},[]);



async function loadInvoices(){

const data =
await getInvoices();

setInvoices(data);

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
Invoices
</h1>



<table
className="
w-full
border
"
>


<thead>

<tr>

<th className="border p-2">
Guest
</th>

<th className="border p-2">
Amount
</th>

<th className="border p-2">
Status
</th>


</tr>

</thead>



<tbody>


{
invoices.map(
(invoice)=>(

<tr
key={invoice.id}
>


<td
className="border p-2"
>
{
invoice.guests?.full_name
}

</td>


<td
className="border p-2"
>
{
invoice.total_amount
}

</td>



<td
className="border p-2"
>
{
invoice.status
}

</td>


<td className="border p-2">

<a

href={`/dashboard/invoices/${invoice.id}/pay`}

className="
bg-green-600
text-white
px-3
py-1
rounded
"

>

Pay

</a>


</td>


</tr>

)

)

}


</tbody>


</table>


</div>

);


}