import { CustomerFormInput } from "@/app/customers/_components/customer-form"
import api from "@/lib/axios"
import { z } from "zod"

export const CustomerSchema = z.object({
  id: z.number(),
  full_name: z.string(),
  email: z.email(),
  phone: z.string().nullable(),
  address: z.string().nullable(),
  created_at: z.string(),
})

export type Customer = z.infer<typeof CustomerSchema>

export const CustomerListSchema = z.array(CustomerSchema)

export async function fetchCustomers(): Promise<Customer[]> {
  const { data } = await api.get("/v1/customers")
  return CustomerListSchema.parse(data)
}

export async function getCustomer(id: number): Promise<Customer> {
  const { data } = await api.get(`/v1/customers/${id}`)
  return CustomerSchema.parse(data)
}

export async function deleteCustomer(id: number): Promise<void> {
  await api.delete(`/v1/customers/${id}`)
}

export async function createCustomer(
  input: CustomerFormInput
): Promise<Customer> {
  const { data } = await api.post(`/v1/customers`, input)
  return CustomerSchema.parse(data)
}

export async function updateCustomer(
  input: CustomerFormInput,
  id: number
): Promise<Customer> {
  const { data } = await api.put(`/v1/customers/${id}`, input)
  return CustomerSchema.parse(data)
}
