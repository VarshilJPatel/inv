"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, Pencil, Plus, Trash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { CustomerForm, CustomerFormInput } from "./_components/customer-form"
import { toast } from "sonner"
import { Spinner } from "@/components/ui/spinner"
import { useCustomers } from "@/features/customers/hooks/use-customers"
import { useDeleteCustomer } from "@/features/customers/hooks/use-delete-customer"
import { useUpdateCustomer } from "@/features/customers/hooks/use-update-customer"
import { useCreateCustomer } from "@/features/customers/hooks/use-create-customer"

export default function CustomersPage() {
  const { data } = useCustomers()
  const [customerToDelete, setCustomerToDelete] = useState<number | null>(null)
  const [createDialogOpen, setCreateDialogOpen] = useState<boolean>(false)
  const [editDialogOpen, setEditDialogOpen] = useState<boolean>(false)
  const { mutateAsync: deleteCustomer, isPending: isDeleting } =
    useDeleteCustomer()
  const { mutateAsync: createCustomer } = useCreateCustomer()
  const { mutateAsync: updateCustomer } = useUpdateCustomer()

  const handleCreate = async (data: CustomerFormInput) => {
    try {
      await createCustomer(data)
      setCreateDialogOpen(false)
    } catch {
      toast.error("Failed to create customer")
    }
  }

  const handleEdit = async (data: CustomerFormInput, id: number) => {
    try {
      await updateCustomer({ input: data, id })
      setEditDialogOpen(false)
    } catch {
      toast.error("Failed to update customer")
    }
  }

  const handleDelete = async () => {
    if (!customerToDelete) return

    try {
      await deleteCustomer(customerToDelete)
      setCustomerToDelete(null)
    } catch (error) {
      toast.error("Failed to delete customer")
    }
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Customers</h1>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus /> Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
            </DialogHeader>
            <CustomerForm
              defaultValues={{
                address: null,
                email: "",
                phone: "",
                full_name: "",
              }}
              onSubmit={handleCreate}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Badge variant="outline">{data.length} customers found</Badge>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Full Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="w-30">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((customer) => (
            <TableRow key={customer.id}>
              <TableCell>{customer.id}</TableCell>
              <TableCell>{customer.full_name}</TableCell>
              <TableCell>{customer.email}</TableCell>
              <TableCell>{customer.phone}</TableCell>
              <TableCell>{customer.created_at}</TableCell>

              <TableCell>
                <ButtonGroup>
                  <Button asChild size="sm" variant="secondary">
                    <Link href={`/customers/${customer.id}`}>
                      <Eye />
                    </Link>
                  </Button>

                  <Dialog
                    open={editDialogOpen}
                    onOpenChange={setEditDialogOpen}
                  >
                    <DialogTrigger asChild>
                      <Button size="sm" variant="secondary">
                        <Pencil />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Edit Customer Details</DialogTitle>
                      </DialogHeader>
                      <CustomerForm
                        defaultValues={{
                          address: customer.address || null,
                          full_name: customer.full_name || "",
                          phone: customer.phone || "",
                          email: customer.email || "",
                        }}
                        onSubmit={(data) => handleEdit(data, customer.id)}
                      />
                    </DialogContent>
                  </Dialog>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() =>
                      !isDeleting && setCustomerToDelete(customer.id)
                    }
                  >
                    {isDeleting ? <Spinner /> : <Trash />}
                  </Button>
                </ButtonGroup>
              </TableCell>
            </TableRow>
          ))}

          {data.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} className="text-center">
                No customers found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <AlertDialog
        open={customerToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setCustomerToDelete(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Customer?</AlertDialogTitle>

            <AlertDialogDescription>
              This action cannot be undone. The customer will be permanently
              removed from the inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>

            <AlertDialogAction
              disabled={isDeleting}
              onClick={handleDelete}
              variant={"destructive"}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
