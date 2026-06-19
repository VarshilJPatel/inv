"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { CustomerFormInput } from "@/app/customers/_components/customer-form"
import { updateCustomer } from "../api/customer-api"
import { customerKeys } from "./use-customers"

export function useUpdateCustomer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (params: { input: CustomerFormInput; id: number }) =>
      updateCustomer(params.input, params.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all })
    },
  })
}
