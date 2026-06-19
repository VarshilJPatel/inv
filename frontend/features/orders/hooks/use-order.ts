"use client"

import { useSuspenseQuery } from "@tanstack/react-query"
import { getOrder } from "../api/order-api"
import { orderKeys } from "./use-orders"

export function useOrder(id: number) {
  return useSuspenseQuery({
    queryKey: orderKeys.detail(id),
    queryFn: () => getOrder(id),
    staleTime: 30 * 60 * 1000,
  })
}
