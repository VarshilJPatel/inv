"use client"

import { useSuspenseQuery } from "@tanstack/react-query"
import { getProduct } from "../api/product-api"
import { productKeys } from "./use-products"

export function useProduct(id: number) {
  return useSuspenseQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => getProduct(id),
    staleTime: 30 * 60 * 1000,
  })
}
