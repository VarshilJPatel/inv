"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProduct } from "../api/product-api"
import { productKeys } from "./use-products"
import { ProductFormInput } from "@/app/products/_components/product-form"

export function useUpdateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (params: { input: ProductFormInput; id: number }) =>
      updateProduct(params.input, params.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all })
    },
  })
}
