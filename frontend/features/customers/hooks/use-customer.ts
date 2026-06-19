"use client"

import { useSuspenseQuery } from "@tanstack/react-query"
import { getCustomer } from "../api/customer-api"
import { customerKeys } from "./use-customers"

export function useCustomer(id: number) {
  return useSuspenseQuery({
    queryKey: customerKeys.detail(id),
    queryFn: () => getCustomer(id),
    staleTime: 30 * 60 * 1000,
  })
}
