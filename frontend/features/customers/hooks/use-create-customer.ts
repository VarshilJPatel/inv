"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createCustomer } from "../api/customer-api"
import { customerKeys } from "./use-customers"

export function useCreateCustomer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all })
    },
  })
}
