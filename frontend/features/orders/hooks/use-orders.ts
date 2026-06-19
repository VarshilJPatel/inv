"use client"

import { useSuspenseQuery } from "@tanstack/react-query"
import { fetchOrders } from "../api/order-api"

export const orderKeys = {
  all: ["orders"] as const,
  detail: (id: number) => ["orders", id] as const,
}

export function useOrders() {
  return useSuspenseQuery({
    queryKey: orderKeys.all,
    queryFn: fetchOrders,
    staleTime: 30 * 60 * 1000,
  })
}
