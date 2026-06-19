"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { OrderFormInput } from "@/app/orders/_components/order-form"
import { updateOrder } from "../api/order-api"
import { orderKeys } from "./use-orders"

export function useUpdateOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (params: { input: OrderFormInput; id: number }) =>
      updateOrder(params.input, params.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
    },
  })
}
