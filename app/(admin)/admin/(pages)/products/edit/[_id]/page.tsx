
import { Suspense } from 'react'
import ProductForm from '@/components/pages/product/product-form'
import { cookies } from 'next/headers'
import { notFound } from 'next/navigation'
import { Product } from '@/types/product'

interface EditPageProps {
    params: Promise<{
        _id: string
    }>
}

async function fetchProduct(_id: string) : Promise<Product> {
    const cookieStore = await cookies()

    const response = await fetch(
        `${process.env.API_URL}/admin/products/${_id}`,
        {
            method: 'GET',
            headers: {
                Cookie: cookieStore.toString(),
            },
            cache: 'no-store',
        }
    )

    if (response.status === 404) {
        notFound()
    }

    if (!response.ok) {
        throw new Error('Failed to fetch product data')
    }

    const data = await response.json()

    return data.product ?? data
}

async function EditProductContent({ params }: EditPageProps) {
    const { _id } = await params
    const productData = await fetchProduct(_id);

    return <ProductForm initialData={productData} isEdit />
}

export default function EditPage({ params }: EditPageProps) {
    return (
        <Suspense
            fallback={
                <div className="p-10 text-center text-sm text-slate-500">
                    Loading product...
                </div>
            }
        >
            <EditProductContent params={params} />
        </Suspense>
    )
}
