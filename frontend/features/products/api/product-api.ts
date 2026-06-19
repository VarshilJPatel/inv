import { ProductFormInput } from "@/app/products/_components/product-form"
import api from "@/lib/axios"
import { z } from "zod"

export const ProductSchema = z.object({
  id: z.number(),
  sku: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  price: z.string(),
  quantity_in_stock: z.number(),
  created_at: z.string(),
  updated_at: z.string().nullable().catch(null),
})

export type Product = z.infer<typeof ProductSchema>

export const ProductListSchema = z.array(ProductSchema)

export async function fetchProducts(): Promise<Product[]> {
  const { data } = await api.get("/v1/products")
  return ProductListSchema.parse(data)
}

export async function getProduct(id: number): Promise<Product> {
  const { data } = await api.get(`/v1/products/${id}`)
  return ProductSchema.parse(data)
}

export async function deleteProduct(id: number): Promise<void> {
  await api.delete(`/v1/products/${id}`)
}

export async function createProduct(input: ProductFormInput): Promise<Product> {
  const { data } = await api.post(`/v1/products`, input)
  return ProductSchema.parse(data)
}

export async function updateProduct(
  input: ProductFormInput,
  id: number
): Promise<Product> {
  const { data } = await api.put(`/v1/products/${id}`, input)
  return ProductSchema.parse(data)
}
