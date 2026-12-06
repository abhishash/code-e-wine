'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import DataTable, { DataTableColumn } from '@/components/common/DataTable'
import { formatDate } from '@/lib/formatDate'
import Link from 'next/link'
import { MoreHorizontal, Pencil, Eye, Trash2, Globe, Archive, Plus, Download, Sparkles, ChevronDown } from 'lucide-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { toast } from '@/components/ui/toast'
import DeleteProductDialog from './delete-product-dialog'
import UpdateProductStatusDialog from './update-product-status-dialog'
import { Pagination, Product } from '@/types/product'

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [pagination, setPagination] = useState<Pagination>()
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [statusProduct, setStatusProduct] = useState<Product | null>(null)
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null)

  // Debounce search (500ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim())
    }, 500)

    return () => clearTimeout(timer)
  }, [search])



  // Fetch products from API
  useEffect(() => {
    const controller = new AbortController()

    async function fetchProducts() {
      try {
        setLoading(true)

        const params = new URLSearchParams({
          search: debouncedSearch,
        })

        const response = await fetch(
          `${process.env.API_URL}/admin/products?${params.toString()}`,
          {
            credentials: 'include',
            signal: controller.signal,
            cache: 'no-store',
          }
        )

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()

        setProducts(data.products ?? []);
        setPagination(data.pagination ?? {});

      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return

        console.error('Error fetching products:', error)
        setProducts([])
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProducts()

    return () => controller.abort()
  }, [debouncedSearch])

  const handleDeleteProduct = async () => {
    if (!selectedProduct) return

    try {
      setDeletingId(selectedProduct._id)

      const response = await fetch(
        `${process.env.API_URL}/admin/products/${selectedProduct._id}`,
        {
          method: 'DELETE',
          credentials: 'include',
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete product')
      }

      setProducts((prev) =>
        prev.filter((item) => item._id !== selectedProduct._id)
      )

      toast.add({ type: "success", title: 'Product deleted successfully.' })
      setSelectedProduct(null)

    } catch (error) {
      toast.add({
        type: "error",
        title: error instanceof Error ? error.message : 'Something went wrong.'
      }
      )
    } finally {
      setDeletingId(null)
    }
  }

  const handleUpdateProductStatus = async () => {
    if (!statusProduct) return

    const newStatus =
      statusProduct.status === 'published' ? 'draft' : 'published'

    try {
      setUpdatingStatusId(statusProduct._id)

      const response = await fetch(
        `${process.env.API_URL}/admin/products/${statusProduct._id}/status`,
        {
          method: 'PATCH',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to update product status')
      }

      setProducts((prev) =>
        prev.map((product) =>
          product._id === statusProduct._id
            ? { ...product, status: newStatus }
            : product
        )
      )

      toast.add({
        type: 'success',
        title: `Product ${newStatus === 'published' ? 'published' : 'unpublished'} successfully.`,
      })

      setStatusProduct(null)

    } catch (error) {
      toast.add({
        type: 'error',
        title: error instanceof Error
          ? error.message
          : 'Something went wrong.',
      })
    } finally {
      setUpdatingStatusId(null)
    }
  }

  const columns = useMemo<DataTableColumn<Product>[]>(() => [
    {
      key: 'thumbnail',
      title: 'Thumbnail',
      render: (product) => (
        <div className="relative h-6 w-16 overflow-hidden rounded-lg">
          <Image
            src={`http://localhost:5000${product.thumbnail}`}
            alt={product.name}
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      ),
    },
    {
      key: 'name',
      title: 'Product Name',
      render: (product) => (
        <Link href={product.slug} className="font-semibold text-blue-400!">
          {product.name}
        </Link>
      ),
    },
    {
      key: 'category',
      title: 'Category',
    },
    {
      key: 'price',
      title: 'Price',
      render: (product) => (
        <span className="font-semibold">
          ₹{product.pricing?.price ?? 0}
        </span>
      ),
    },
    {
      key: 'createdAt',
      title: 'Date',
      render: (product) => formatDate(product.createdAt),
    },
    {
      key: 'status',
      title: 'Status',
      render: (product) => (
        <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${product.status === 'published'
          ? 'bg-emerald-50 text-emerald-700'
          : product.status === 'draft'
            ? 'bg-amber-50 text-amber-700'
            : 'bg-red-50 text-red-600'
          }`}>
          {product.status}
        </span>
      ),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (product) => (

        <DropdownMenu>
          <DropdownMenuTrigger>
            <button
              type="button"
              className="group inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-transparent text-slate-400 transition-all duration-200 hover:border-slate-200 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              aria-label={`Actions for ${product.name}`}
            >
              <MoreHorizontal
                size={19}
                className="transition-transform duration-200 group-data-[state=open]:rotate-90"
              />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="w-60 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-xl shadow-slate-900/10 animate-in fade-in-0 zoom-in-95"
          >
            {/* Manage */}

            <DropdownMenuItem>
              <Link
                href={`/admin/products/edit/${product._id}`}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1 text-xs font-medium text-slate-600 outline-none transition-colors hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Pencil size={15} />
                </span>
                <span className="flex-1">Edit Product</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Link
                href={`/products/${product.slug}`}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1 text-xs font-medium text-slate-600 outline-none transition-colors hover:bg-violet-50 hover:text-violet-700 focus:bg-violet-50 focus:text-violet-700"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                  <Eye size={15} />
                </span>
                <span className="flex-1">View Details</span>
              </Link>
            </DropdownMenuItem>


            {/* Visibility */}

            <DropdownMenuItem>
              <button onClick={() => setStatusProduct(product)} className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1 text-xs font-medium text-slate-600 outline-none transition-colors hover:bg-emerald-50 hover:text-emerald-700 focus:bg-emerald-50 focus:text-emerald-700">

                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${product.status === 'published'
                  ? 'bg-amber-50 text-amber-600'
                  : 'bg-emerald-50 text-emerald-600'
                  }`}>
                  {product.status === 'published'
                    ? <Archive size={15} />
                    : <Globe size={15} />
                  }
                </span>

                <span className="flex-1">
                  {product.status === 'published'
                    ? 'Unpublish Product'
                    : 'Publish Product'
                  }
                </span>
              </button>
            </DropdownMenuItem>


            {/* Danger Zone */}

            <DropdownMenuItem>
              <button
                onClick={() => setSelectedProduct(product)}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1 text-xs font-semibold text-red-600 outline-none transition-colors hover:bg-red-50 focus:bg-red-50 focus:text-red-700">

                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600">
                  <Trash2 size={15} />
                </span>
                Delete Product
              </button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ], [])

  return (
    <div className="space-y-6">
      <div className="mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight md:text-3xl">
            Add Professional Products
            <Sparkles size={20} className="text-amber-500" />
          </h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            // onClick={() => setPeriod(period === 'Last 7 days' ? 'Last 30 days' : 'Last 7 days')}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium shadow-sm hover:bg-slate-50"
          >
            <span className="text-slate-400">▦</span>
            {/* {period} */}
            <ChevronDown size={15} />
          </button>

          <button
            // onClick={() => notify('Your report is being prepared.')}
            className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary cursor-pointer"
          >
            <Download size={16} /> Export
          </button>
          <Link
            href={"/admin/products/add"}
            className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold !text-white shadow-sm transition hover:bg-primary cursor-pointer"
          >
            <Plus size={16} /> Add
          </Link>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={products}
        loading={loading}
        pageSize={pagination?.limit}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search products..."
        getRowId={(product) => product._id}
        emptyMessage="No products found."
      />

      <DeleteProductDialog
        open={selectedProduct !== null}
        onOpenChange={(open) => {
          if (!open && !deletingId) {
            setSelectedProduct(null)
          }
        }}
        productName={selectedProduct?.name ?? ''}
        loading={deletingId === selectedProduct?._id}
        onConfirm={handleDeleteProduct}
      />

      <UpdateProductStatusDialog
        open={statusProduct !== null}
        onOpenChange={(open) => {
          if (!open && !updatingStatusId) {
            setStatusProduct(null)
          }
        }}
        productName={statusProduct?.name ?? ''}
        currentStatus={statusProduct?.status ?? 'draft'}
        loading={updatingStatusId === statusProduct?._id}
        onConfirm={handleUpdateProductStatus}
      />
    </div>
  )
}