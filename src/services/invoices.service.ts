import api from "@/lib/axios";


export async function getInvoices(){

  const response =
    await api.get("/invoices");

  return response.data;

}



export async function getInvoice(
  id:string
){

  const response =
    await api.get(
      `/invoices/${id}`
    );

  return response.data;

}