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
import { OrderForm, OrderFormInput } from "./_components/order-form"
import { toast } from "sonner"
import { Spinner } from "@/components/ui/spinner"
import { useOrders } from "@/features/orders/hooks/use-orders"
import { useCreateOrder } from "@/features/orders/hooks/use-create-order"
import { useUpdateOrder } from "@/features/orders/hooks/use-update-order"
import { useDeleteOrder } from "@/features/orders/hooks/use-delete-order"

export default function OrdersPage() {
  const { data } = useOrders()
  const [orderToDelete, setOrderToDelete] = useState<number | null>(null)
  const [createDialogOpen, setCreateDialogOpen] = useState<boolean>(false)
  const [editDialogOpen, setEditDialogOpen] = useState<boolean>(false)
  const { mutateAsync: deleteOrder, isPending: isDeleting } = useDeleteOrder()
  const { mutateAsync: createOrder } = useCreateOrder()
  const { mutateAsync: updateOrder } = useUpdateOrder()

  const handleCreate = async (data: OrderFormInput) => {
    try {
      await createOrder(data)
      setCreateDialogOpen(false)
    } catch {
      toast.error("Failed to create order")
    }
  }

  const handleEdit = async (data: OrderFormInput, id: number) => {
    try {
      await updateOrder({ input: data, id })
      setEditDialogOpen(false)
    } catch {
      toast.error("Failed to update order")
    }
  }

  const handleDelete = async () => {
    if (!orderToDelete) return

    try {
      await deleteOrder(orderToDelete)
      setOrderToDelete(null)
    } catch (error) {
      toast.error("Failed to delete order")
    }
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Orders</h1>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus /> Add Order
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Add New Order</DialogTitle>
            </DialogHeader>
            <OrderForm
              defaultValues={{
                customer_id: null,
                product_id: null,
                quantity: 0,
              }}
              onSubmit={handleCreate}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Badge variant="outline">{data.length} orders found</Badge>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="w-30">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((order) => (
            <TableRow key={order.id}>
              <TableCell>{order.id}</TableCell>
              <TableCell>{order.created_at}</TableCell>

              <TableCell>
                <ButtonGroup>
                  <Button asChild size="sm" variant="secondary">
                    <Link href={`/orders/${order.id}`}>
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
                        <DialogTitle>Edit Order Details</DialogTitle>
                      </DialogHeader>
                      {/* <OrderForm
                        defaultValues={{
                          address: order.address || null,
                          full_name: order.full_name || "",
                          phone: order.phone || "",
                          email: order.email || "",
                        }}
                        onSubmit={(data) => handleEdit(data, order.id)}
                      /> */}
                    </DialogContent>
                  </Dialog>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => !isDeleting && setOrderToDelete(order.id)}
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
                No orders found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <AlertDialog
        open={orderToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setOrderToDelete(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Order?</AlertDialogTitle>

            <AlertDialogDescription>
              This action cannot be undone. The order will be permanently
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
