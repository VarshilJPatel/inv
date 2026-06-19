"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteOrder } from "../api/order-api"
import { orderKeys } from "./use-orders"

export function useDeleteOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
    },
  })
}
