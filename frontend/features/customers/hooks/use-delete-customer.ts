"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteCustomer } from "../api/customer-api"
import { customerKeys } from "./use-customers"

export function useDeleteCustomer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all })
    },
  })
}
