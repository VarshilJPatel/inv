"use client"

import { useSuspenseQuery } from "@tanstack/react-query"
import { fetchCustomers } from "../api/customer-api"

export const customerKeys = {
  all: ["customers"] as const,
  detail: (id: number) => ["customers", id] as const,
}

export function useCustomers() {
  return useSuspenseQuery({
    queryKey: customerKeys.all,
    queryFn: fetchCustomers,
    staleTime: 30 * 60 * 1000,
  })
}
