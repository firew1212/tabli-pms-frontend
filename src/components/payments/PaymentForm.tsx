"use client";


import {
  useState,
} from "react";


export default function PaymentForm({
  invoice,
  onSubmit,
}: any) {


const [amount,setAmount]
=
useState(
 Number(invoice.total_amount)
);


const [method,setMethod]
=
useState(
 "CASH"
);



function submit(){

 onSubmit({

  invoice_id:
   invoice.id,

  amount:
   Number(amount),

  method,

 });

}



return (

<div
className="
space-y-4
border
p-5
rounded
"
>


<h2
className="
text-xl
font-bold
"
>
Payment
</h2>



<input

type="number"

value={amount}

onChange={
e =>
setAmount(
Number(e.target.value)
)
}

className="
border
p-2
w-full
"

/>



<select

value={method}

onChange={
e =>
setMethod(
e.target.value
)
}

className="
border
p-2
w-full
"

>


<option value="CASH">
Cash
</option>


<option value="BANK_TRANSFER">
Bank Transfer
</option>


<option value="TELEBIRR">
Telebirr
</option>


<option value="CBE">
CBE
</option>


</select>



<button

onClick={submit}

className="
bg-green-600
text-white
px-4
py-2
rounded
"

>

Pay Now

</button>


</div>

);

}