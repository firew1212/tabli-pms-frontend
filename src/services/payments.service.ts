import api from "@/lib/axios";


export async function createPayment(
 data:any
){

const response =
await api.post(
 "/payments",
 data
);


return response.data;

}



export async function getPayments(){

const response =
await api.get(
 "/payments"
);


return response.data;

}