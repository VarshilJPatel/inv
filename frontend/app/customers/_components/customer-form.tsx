import { useForm } from "@tanstack/react-form"
import { z } from "zod"

import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

const CustomerFormSchema = z.object({
  full_name: z.string().min(1, "Name is required"),
  email: z.email("Provide a valid email"),
  phone: z
    .string()
    .min(10, "Must be 10 characters")
    .max(10, "Must be 10 characters"),
  address: z.string().nullable(),
})

export type CustomerFormInput = z.infer<typeof CustomerFormSchema>

export function CustomerForm(props: {
  defaultValues: CustomerFormInput
  onSubmit: (data: CustomerFormInput) => Promise<void>
}) {
  const form = useForm({
    defaultValues: props.defaultValues,
    validators: {
      onSubmit: CustomerFormSchema,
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
          name="full_name"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Full Name</Label>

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
          name="email"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Email</Label>

              <Input
                id={field.name}
                name={field.name}
                type="email"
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
          name="phone"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Phone Number (Optional)</Label>

              <InputGroup>
                <InputGroupAddon>+91</InputGroupAddon>
                <InputGroupInput
                  id={field.name}
                  name={field.name}
                  type="tel"
                  value={field.state.value ?? ""}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </InputGroup>

              {field.state.meta.errors.length > 0 && (
                <FieldError>{field.state.meta.errors[0]?.message}</FieldError>
              )}
            </Field>
          )}
        />

        <form.Field
          name="address"
          children={(field) => (
            <Field>
              <Label htmlFor={field.name}>Address (Optional)</Label>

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

        <form.Subscribe
          selector={(state) => ({
            canSubmit: state.canSubmit,
            isSubmitting: state.isSubmitting,
          })}
          children={({ canSubmit, isSubmitting }) => (
            <Field>
              <Button type="submit" disabled={!canSubmit || isSubmitting}>
                {isSubmitting ? "Saving..." : "Add Customer"}
              </Button>
            </Field>
          )}
        />
      </FieldGroup>
    </form>
  )
}
