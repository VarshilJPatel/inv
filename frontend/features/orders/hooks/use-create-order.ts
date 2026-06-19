"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createOrder } from "../api/order-api"
import { orderKeys } from "./use-orders"

export function useCreateOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
    },
  })
}
