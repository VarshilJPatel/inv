import { useForm } from "@tanstack/react-form"
import { z } from "zod"

import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useCustomers } from "@/features/customers/hooks/use-customers"
import { useProducts } from "@/features/products/hooks/use-products"

const OrderFormSchema = z
  .object({
    product_id: z.number().nullable(),
    customer_id: z.number().nullable(),
    quantity: z.number().gte(1, "Must be >= 1"),
  })
  .superRefine((data, ctx) => {
    if (data.product_id === null) {
      ctx.addIssue({
        code: "custom",
        message: "Please select a product",
        path: ["product_id"],
      })
    }

    if (data.customer_id === null) {
      ctx.addIssue({
        code: "custom",
        message: "Please select a customer",
        path: ["customer_id"],
      })
    }
  })

export type OrderFormInput = z.infer<typeof OrderFormSchema>

export function OrderForm(props: {
  defaultValues: OrderFormInput
  onSubmit: (data: OrderFormInput) => Promise<void>
}) {
  const { data: customers } = useCustomers()
  const { data: products } = useProducts()

  const form = useForm({
    defaultValues: props.defaultValues,
    validators: {
      onSubmit: OrderFormSchema,
    },
    onSubmit: async ({ value }) => {
      await props.onSubmit(value)
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        void form.handleSubmit()
      }}
    >
      <FieldGroup>
        <form.Field
          name="customer_id"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Select Customer</Label>

              <Select
                name="customer_id"
                value={field.state.value?.toString() ?? ""}
                onValueChange={(val) => field.handleChange(Number(val))}
              >
                <SelectTrigger id={field.name} onBlur={field.handleBlur}>
                  <SelectValue placeholder="Select a customer..." />
                </SelectTrigger>
                <SelectContent>
                  {customers?.map((customer) => (
                    <SelectItem
                      key={customer.id}
                      value={customer.id.toString()}
                    >
                      <div className="flex flex-col space-y-2">
                        {customer.full_name}
                        {customer.email}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {field.state.meta.errors.length > 0 && (
                <FieldError>{field.state.meta.errors[0]?.message}</FieldError>
              )}
            </Field>
          )}
        />

        <form.Field
          name="product_id"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Select Product</Label>

              <Select
                name="quantity"
                value={field.state.value?.toString() ?? ""}
                onValueChange={(val) => field.handleChange(Number(val))}
              >
                <SelectTrigger id={field.name} onBlur={field.handleBlur}>
                  <SelectValue placeholder="Select a product..." />
                </SelectTrigger>
                <SelectContent>
                  {products?.map((product) => (
                    <SelectItem key={product.id} value={product.id.toString()}>
                      {product.sku} — {product.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {field.state.meta.errors.length > 0 && (
                <FieldError>{field.state.meta.errors[0]?.message}</FieldError>
              )}
            </Field>
          )}
        />

        <form.Field
          name="quantity"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Quantity</Label>

              <InputGroup>
                <InputGroupAddon>Pcs</InputGroupAddon>
                <InputGroupInput
                  id={field.name}
                  name={field.name}
                  type="number"
                  min={1}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(Number(e.target.value))}
                />
              </InputGroup>

              {field.state.meta.errors.length > 0 && (
                <FieldError>{field.state.meta.errors[0]?.message}</FieldError>
              )}
            </Field>
          )}
        />

        <form.Subscribe
          selector={(state) => ({
            canSubmit: state.canSubmit,
            isSubmitting: state.isSubmitting,
          })}
          children={({ canSubmit, isSubmitting }) => (
            <Field>
              <Button type="submit" disabled={!canSubmit || isSubmitting}>
                {isSubmitting ? "Saving..." : "Create Order"}
              </Button>
            </Field>
          )}
        />
      </FieldGroup>
    </form>
  )
}
