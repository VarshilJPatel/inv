"use client"

import { useProduct } from "@/features/products/hooks/use-product"
import { useParams } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Box, Calendar, DollarSign, Tag, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ProductPage() {
  const { id } = useParams()
  const { data } = useProduct(Number(id))

  if (!data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="animate-pulse text-muted-foreground">
          Loading product details...
        </p>
      </div>
    )
  }

  const isStockLow = data.quantity_in_stock < 5
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(Number(data.price))

  const formattedDate = new Date(data.created_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Back Navigation */}
        <Link
          href="/products"
          className="group mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to products
        </Link>

        {/* Main Product Card Container */}
        <main className="grid gap-6 rounded-xl border bg-card p-6 text-card-foreground shadow-sm md:grid-cols-2 md:p-8">
          {/* Left Side: Product Visual Placeholder */}
          <div className="flex min-h-75 flex-col items-center justify-center rounded-lg border border-dashed bg-muted/40 p-8 md:min-h-full">
            <Box className="mb-4 h-16 w-16 stroke-[1.5] text-muted-foreground/60" />
            <span className="rounded bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
              ID: {data.id}
            </span>
          </div>

          {/* Right Side: Product Details */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              {/* SKU & Stock Badge */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1 font-mono text-xs tracking-wider text-muted-foreground uppercase">
                  <Tag className="h-3 w-3" /> SKU: {data.sku}
                </span>
                <Badge
                  variant={isStockLow ? "destructive" : "secondary"}
                  className="text-xs font-medium"
                >
                  {data.quantity_in_stock} in stock
                </Badge>
              </div>

              {/* Title & Description */}
              <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {data.name}
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {data.description ||
                  "No description provided for this product."}
              </p>
            </div>

            <Separator />

            {/* Price & Meta Metadata */}
            <div className="space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-primary">
                  {formattedPrice}
                </span>
              </div>

              {/* Date Metadata */}
              <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/50 p-2.5 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <span>Added on {formattedDate}</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
