import { useForm } from "@tanstack/react-form"
import { z } from "zod"

import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group"

const ProductFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().nullable(),
  price: z.number().positive("Price must be greater than 0"),
  quantity_in_stock: z.number().gt(0, "Quantity must be greater than 0"),
})

export type ProductFormInput = z.infer<typeof ProductFormSchema>

export function ProductForm(props: {
  defaultValues: ProductFormInput
  onSubmit: (data: ProductFormInput) => Promise<void>
}) {
  const form = useForm({
    defaultValues: props.defaultValues,
    validators: {
      onSubmit: ProductFormSchema,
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
          name="name"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Name</Label>

              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />

              {field.state.meta.errors.length > 0 && (
                <FieldError>{field.state.meta.errors[0]?.message}</FieldError>
              )}
            </Field>
          )}
        />

        <form.Field
          name="description"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Description</Label>

              <Textarea
                id={field.name}
                name={field.name}
                value={field.state.value ?? ""}
                onBlur={field.handleBlur}
                onChange={(e) =>
                  field.handleChange(
                    e.target.value === "" ? null : e.target.value
                  )
                }
              />

              {field.state.meta.errors.length > 0 && (
                <FieldError>{field.state.meta.errors[0]?.message}</FieldError>
              )}
            </Field>
          )}
        />

        <form.Field
          name="price"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Price</Label>

              <InputGroup>
                <InputGroupAddon>₹</InputGroupAddon>

                <Input
                  id={field.name}
                  name={field.name}
                  type="number"
                  min={0}
                  step="0.01"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                />
              </InputGroup>

              {field.state.meta.errors.length > 0 && (
                <FieldError>{field.state.meta.errors[0]?.message}</FieldError>
              )}
            </Field>
          )}
        />

        <form.Field
          name="quantity_in_stock"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Quantity</Label>

              <InputGroup>
                <Input
                  id={field.name}
                  name={field.name}
                  type="number"
                  min={1}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                />

                <InputGroupAddon>Pcs</InputGroupAddon>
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
                {isSubmitting ? "Saving..." : "Add Product"}
              </Button>
            </Field>
          )}
        />
      </FieldGroup>
    </form>
  )
}
