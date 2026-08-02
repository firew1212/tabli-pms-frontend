"use client";


import {
useEffect,
useState,
} from "react";


import {
useRouter,
useParams,
} from "next/navigation";


import {
getInvoice,
} from "@/services/invoices.service";


import {
createPayment,
} from "@/services/payments.service";


import PaymentForm
from "@/components/payments/PaymentForm";



export default function PayInvoicePage(){


const params =
useParams();


const id =
params.id as string;


const router =
useRouter();


const [invoice,setInvoice]
=
useState<any>(null);



useEffect(()=>{

load();

},[]);



async function load(){

const data =
await getInvoice(id);

setInvoice(data);

}



async function savePayment(
data:any
){

await createPayment(data);


alert(
"Payment completed"
);


router.push(
"/dashboard/invoices"
);


}



if(!invoice)
return <div>
Loading...
</div>



return (

<div>


<h1
className="
text-3xl
font-bold
mb-5
"
>

Pay Invoice

</h1>


<PaymentForm

invoice={invoice}

onSubmit={savePayment}

/>


</div>

);


}