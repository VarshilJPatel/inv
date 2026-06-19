"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, Pencil, Plus, Trash } from "lucide-react"

import { useProducts } from "@/features/products/hooks/use-products"
import { useDeleteProduct } from "@/features/products/hooks/use-delete-product"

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
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ProductForm, ProductFormInput } from "./_components/product-form"
import { toast } from "sonner"
import { useCreateProduct } from "@/features/products/hooks/use-create-product"
import { Spinner } from "@/components/ui/spinner"
import { useUpdateProduct } from "@/features/products/hooks/use-update-product"

export default function ProductsPage() {
  const { data } = useProducts()
  const [productToDelete, setProductToDelete] = useState<number | null>(null)
  const [createDialogOpen, setCreateDialogOpen] = useState<boolean>(false)
  const [editDialogOpen, setEditDialogOpen] = useState<boolean>(false)
  const { mutateAsync: deleteProduct, isPending: isDeleting } =
    useDeleteProduct()
  const { mutateAsync: createProduct } = useCreateProduct()
  const { mutateAsync: updateProduct } = useUpdateProduct()

  const handleCreate = async (data: ProductFormInput) => {
    try {
      await createProduct(data)
      setCreateDialogOpen(false)
    } catch {
      toast.error("Failed to create product")
    }
  }

  const handleEdit = async (data: ProductFormInput, id: number) => {
    try {
      await updateProduct({ input: data, id })
      setEditDialogOpen(false)
    } catch {
      toast.error("Failed to update product")
    }
  }

  const handleDelete = async () => {
    if (!productToDelete) return

    try {
      await deleteProduct(productToDelete)
      setProductToDelete(null)
    } catch (error) {
      toast.error("Failed to delete product")
    }
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus /> Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
            </DialogHeader>
            <ProductForm
              defaultValues={{
                description: null,
                name: "",
                price: 0,
                quantity_in_stock: 0,
              }}
              onSubmit={handleCreate}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Badge variant="outline">{data.length} products found</Badge>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Quantity In Stock</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="w-30">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.id}</TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.sku}</TableCell>
              <TableCell>{product.price}</TableCell>
              <TableCell>{product.quantity_in_stock}</TableCell>
              <TableCell>{product.created_at}</TableCell>

              <TableCell>
                <ButtonGroup>
                  <Button asChild size="sm" variant="secondary">
                    <Link href={`/products/${product.id}`}>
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
                        <DialogTitle>Edit Product Details</DialogTitle>
                      </DialogHeader>
                      <ProductForm
                        defaultValues={{
                          description: product.description || null,
                          name: product.name || "",
                          price: Number(product.price) ?? 0,
                          quantity_in_stock: product.quantity_in_stock ?? 0,
                        }}
                        onSubmit={(data) => handleEdit(data, product.id)}
                      />
                    </DialogContent>
                  </Dialog>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() =>
                      !isDeleting && setProductToDelete(product.id)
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
                No products found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <AlertDialog
        open={productToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setProductToDelete(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product?</AlertDialogTitle>

            <AlertDialogDescription>
              This action cannot be undone. The product will be permanently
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
