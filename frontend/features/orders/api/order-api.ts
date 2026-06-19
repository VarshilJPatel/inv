import { OrderFormInput } from "@/app/orders/_components/order-form"
import api from "@/lib/axios"
import { z } from "zod"

export const OrderSchema = z.object({
  id: z.number(),
  product_id: z.number(),
  customer_id: z.number(),
  quantity: z.number(),
  total_amount: z.string(),
  unit_price: z.string(),
  status: z.string(),
  created_at: z.string(),
  updated_at: z.string().nullable().catch(null),
  customer: z.object({
    id: z.number(),
    full_name: z.string(),
    email: z.email(),
  }),
  product: z.object({
    id: z.number(),
    name: z.string(),
    price: z.string(),
  }),
})

export type Order = z.infer<typeof OrderSchema>

export const OrderListSchema = z.array(OrderSchema)

export async function fetchOrders(): Promise<Order[]> {
  const { data } = await api.get("/v1/orders")
  return OrderListSchema.parse(data)
}

export async function getOrder(id: number): Promise<Order> {
  const { data } = await api.get(`/v1/orders/${id}`)
  return OrderSchema.parse(data)
}

export async function deleteOrder(id: number): Promise<void> {
  await api.delete(`/v1/orders/${id}`)
}

export async function createOrder(input: OrderFormInput): Promise<Order> {
  const { data } = await api.post(`/v1/orders`, input)
  return OrderSchema.parse(data)
}

export async function updateOrder(
  input: OrderFormInput,
  id: number
): Promise<Order> {
  const { data } = await api.put(`/v1/orders/${id}`, input)
  return OrderSchema.parse(data)
}
