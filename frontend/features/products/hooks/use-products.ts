"use client"

import { useSuspenseQuery } from "@tanstack/react-query"
import { fetchProducts } from "../api/product-api"

export const productKeys = {
  all: ["products"] as const,
  detail: (id: number) => ["products", id] as const,
}

export function useProducts() {
  return useSuspenseQuery({
    queryKey: productKeys.all,
    queryFn: fetchProducts,
    staleTime: 30 * 60 * 1000,
  })
}
