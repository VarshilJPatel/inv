"use client"

import { useCustomer } from "@/features/customers/hooks/use-customer"
import { useParams } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Mail, Phone, MapPin, Calendar, ArrowLeft, User } from "lucide-react"
import Link from "next/link"

export default function CustomerPage() {
  const { id } = useParams()
  const { data } = useCustomer(Number(id))

  // Safe fallback while data is fetching or if it's undefined
  if (!data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="animate-pulse text-muted-foreground">
          Loading customer profile...
        </p>
      </div>
    )
  }

  const formattedDate = new Date(data.created_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  const initials = data.full_name
    ? data.full_name
        .split(" ")
        .map((n: string) => n)
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "CU"

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Back Navigation */}
        <Link
          href="/customers"
          className="group mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to customers
        </Link>

        {/* Profile Card Layout */}
        <Card className="overflow-hidden border shadow-sm">
          {/* Subtle Accent Header Banner */}
          <div className="h-24 border-b bg-linear-to-r from-primary/10 to-primary/5" />

          <CardHeader className="relative px-6 pb-4 md:px-8">
            {/* Split Header layout for Avatar + Name & ID Badge */}
            <div className="-mt-16 flex flex-col justify-between gap-4 sm:-mt-14 sm:flex-row sm:items-end">
              {/* Avatar & Core Identity */}
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
                <div className="flex h-20 w-20 items-center justify-center rounded-xl border-4 border-background bg-primary text-2xl font-semibold text-primary-foreground shadow-md select-none">
                  {initials}
                </div>
                <div className="space-y-1">
                  <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {data.full_name}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 rounded border border-border/50 bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
                    <User className="h-3 w-3" /> Customer ID: {data.id}
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="self-start sm:self-auto">
                <Badge
                  variant="secondary"
                  className="px-3 py-1 text-xs font-medium"
                >
                  Active Account
                </Badge>
              </div>
            </div>
          </CardHeader>

          <Separator className="mx-6 w-auto md:mx-8" />

          {/* Contact & Address Details Grid */}
          <CardContent className="space-y-6 p-6 md:p-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Email Block */}
              <div className="flex items-start gap-3 rounded-xl border bg-muted/30 p-3.5">
                <div className="mt-0.5 rounded-lg border bg-background p-2 text-primary shadow-sm">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <span className="block text-xs font-medium text-muted-foreground">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${data.email}`}
                    className="text-sm font-medium break-all text-foreground hover:underline"
                  >
                    {data.email}
                  </a>
                </div>
              </div>

              {/* Phone Block */}
              <div className="flex items-start gap-3 rounded-xl border bg-muted/30 p-3.5">
                <div className="mt-0.5 rounded-lg border bg-background p-2 text-primary shadow-sm">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-xs font-medium text-muted-foreground">
                    Phone Number
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {data.phone || "—"}
                  </span>
                </div>
              </div>
            </div>

            {/* Address Row Block */}
            <div className="flex items-start gap-3 rounded-xl border bg-muted/30 p-4">
              <div className="mt-0.5 rounded-lg border bg-background p-2 text-primary shadow-sm">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="space-y-0.5">
                <span className="block text-xs font-medium text-muted-foreground">
                  Physical Address
                </span>
                <p className="text-sm leading-relaxed font-medium text-foreground">
                  {data.address || "No address on file."}
                </p>
              </div>
            </div>

            <Separator />

            {/* Meta Registration Footer */}
            <div className="flex w-fit items-center gap-2 rounded-lg border border-border/60 bg-muted/50 p-3 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5 text-muted-foreground/80" />
              <span>Customer joined on {formattedDate}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
