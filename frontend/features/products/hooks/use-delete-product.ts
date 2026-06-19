"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteProduct } from "../api/product-api"
import { productKeys } from "./use-products"

export function useDeleteProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all })
    },
  })
}
