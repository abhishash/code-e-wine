'use client'

import { useEffect, useState } from 'react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import {
    Plus,
    X,
    ImagePlus,
    Package,
    Layers,
    Code2,
    IndianRupee,
    Globe,
    Save,
    Trash2,
    MoveLeft,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { toast } from '@/components/ui/toast'
import { Product } from '@/types/product'

interface FeatureField {
    value: string
}

interface ProductFormValues {
    name: string
    slug: string
    category: string
    productType: string
    shortDescription: string
    description: string
    pricingModel: string
    price: number | string
    comparePrice: number | string
    licenseType: string
    features: FeatureField[]
    frontendTechnologies: string
    backendTechnologies: string
    database: string
    otherTechnologies: string
    demoUrl: string
    documentationUrl: string
    websiteUrl: string
    videoUrl: string
    featured: boolean
    status: string
    thumbnail: FileList
}

const defaultValues: ProductFormValues = {
    name: '',
    slug: '',
    category: 'ecommerce',
    productType: 'web-application',
    shortDescription: '',
    description: '',
    pricingModel: 'one-time',
    price: '',
    comparePrice: '',
    licenseType: 'single',
    features: [{ value: '' }],
    frontendTechnologies: '',
    backendTechnologies: '',
    database: '',
    otherTechnologies: '',
    demoUrl: '',
    documentationUrl: '',
    websiteUrl: '',
    videoUrl: '',
    featured: false,
    status: 'draft',
    thumbnail: undefined as unknown as FileList,
}

export default function ProductForm({
    initialData,
    isEdit = false,
}: {
    initialData?: Product,
    isEdit?: boolean
}) {
    const router = useRouter()

    const [loading, setLoading] = useState(false)
    const [thumbnailFile, setThumbnailFile] = useState<File | null>(null)
    const [thumbnailPreview, setThumbnailPreview] = useState('')
    const [screenshotFiles, setScreenshotFiles] = useState<File[]>([])
    const [screenshotPreviews, setScreenshotPreviews] = useState<string[]>([])

    const {
        register,
        control,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm<ProductFormValues>({
        defaultValues,
    })

    const {
        fields: featureFields,
        append,
        remove,
    } = useFieldArray({
        control,
        name: 'features',
    })

    // Populate form when editing an existing product.
    useEffect(() => {
        if (!initialData) return

        reset({
            name: initialData.name ?? '',
            slug: initialData.slug ?? '',
            category: initialData.category ?? 'ecommerce',
            productType: initialData.productType ?? 'web-application',
            shortDescription: initialData.shortDescription ?? '',
            description: initialData.description ?? '',
            pricingModel: initialData.pricing?.model ?? 'one-time',
            price: initialData.pricing?.price ?? '',
            comparePrice: initialData.pricing?.comparePrice ?? '',
            licenseType: initialData.pricing?.licenseType ?? 'single',
            features: initialData.features?.length
                ? initialData.features.map(value => ({ value }))
                : [{ value: '' }],
            frontendTechnologies:
                initialData.technologies?.frontend?.join(', ') ?? '',
            backendTechnologies:
                initialData.technologies?.backend?.join(', ') ?? '',
            database:
                initialData.technologies?.database?.join(', ') ?? '',
            otherTechnologies:
                initialData.technologies?.others?.join(', ') ?? '',
            demoUrl: initialData.links?.demo ?? '',
            documentationUrl: initialData.links?.documentation ?? '',
            websiteUrl: initialData.links?.website ?? '',
            videoUrl: initialData.links?.video ?? '',
            featured: initialData.featured ?? false,
            status: initialData.status ?? 'draft',
            thumbnail: undefined as unknown as FileList,
        })

        if (initialData.thumbnail) {
            setThumbnailPreview(
                `http://localhost:5000${initialData.thumbnail}`
            )
        }

        if (initialData.screenshots?.length) {
            setScreenshotPreviews(
                initialData.screenshots.map(
                    path => `http://localhost:5000${path}`
                )
            )
        }
    }, [initialData, reset])

    // Thumbnail selection
    const handleThumbnail = (file?: File) => {
        if (!file) return

        if (!file.type.startsWith('image/')) {
            toast.add({
                type: 'error',
                description: 'Please select a valid image',
            })
            return
        }

        setThumbnailFile(file)
        setThumbnailPreview(URL.createObjectURL(file))
    }

    // Screenshot selection
    const handleScreenshots = (files: FileList | null) => {
        if (!files) return

        const selected = Array.from(files).filter(file =>
            file.type.startsWith('image/')
        )

        setScreenshotFiles(prev => [...prev, ...selected])
        setScreenshotPreviews(prev => [
            ...prev,
            ...selected.map(file => URL.createObjectURL(file)),
        ])
    }

    const removeScreenshot = (index: number) => {
        setScreenshotFiles(prev => prev.filter((_, i) => i !== index))
        setScreenshotPreviews(prev => prev.filter((_, i) => i !== index))
    }

    // Form submission
    const onSubmit = async (values: ProductFormValues) => {
        if (!thumbnailFile && !initialData?.thumbnail) {
            toast.add({
                type: 'error',
                description: 'Please upload a product thumbnail',
            })
            return
        }

        const formData = new FormData()

        formData.append('name', values.name)
        formData.append('slug', values.slug)
        formData.append('category', values.category)
        formData.append('productType', values.productType)
        formData.append('shortDescription', values.shortDescription)
        formData.append('description', values.description)

        formData.append('pricingModel', values.pricingModel)
        formData.append('price', String(values.price || 0))
        formData.append('comparePrice', String(values.comparePrice || 0))
        formData.append('licenseType', values.licenseType)

        formData.append(
            'features',
            JSON.stringify(
                values.features
                    .map(feature => feature.value.trim())
                    .filter(Boolean)
            )
        )

        formData.append(
            'technologies',
            JSON.stringify({
                frontend: values.frontendTechnologies
                    .split(',')
                    .map(item => item.trim())
                    .filter(Boolean),
                backend: values.backendTechnologies
                    .split(',')
                    .map(item => item.trim())
                    .filter(Boolean),
                database: values.database
                    .split(',')
                    .map(item => item.trim())
                    .filter(Boolean),
                others: values.otherTechnologies
                    .split(',')
                    .map(item => item.trim())
                    .filter(Boolean),
            })
        )

        formData.append('demoUrl', values.demoUrl)
        formData.append('documentationUrl', values.documentationUrl)
        formData.append('websiteUrl', values.websiteUrl)
        formData.append('videoUrl', values.videoUrl)
        formData.append('featured', String(values.featured))
        formData.append('status', values.status)

        if (thumbnailFile) {
            formData.append('thumbnail', thumbnailFile)
        }

        screenshotFiles.forEach(file => {
            formData.append('screenshotFiles', file)
        })

        // Keep the already-uploaded screenshot paths when editing.
        const existingScreenshots = initialData?.screenshots ?? []
        const retainedScreenshots = existingScreenshots.filter(path =>
            screenshotPreviews.includes(
                `http://localhost:5000${path}`
            )
        )

        formData.append(
            'existingScreenshots',
            JSON.stringify(retainedScreenshots)
        )

        try {
            setLoading(true)

            const url = isEdit
                ? `${process.env.API_URL}/admin/products/${initialData?._id}`
                : `${process.env.API_URL}/admin/products`

            const response = await fetch(url, {
                method: isEdit ? 'PUT' : 'POST',
                body: formData,
                credentials: 'include',
            })

            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message ||
                    `Unable to ${isEdit ? 'update' : 'create'} product`
                )
            }

            toast.add({
                type: 'success',
                description: `Product ${isEdit ? 'updated' : 'created'} successfully!`,
            })

            router.push('/admin/products')
            router.refresh()
        } catch (error) {
            toast.add({
                type: 'error',
                description:
                    error instanceof Error
                        ? error.message
                        : 'Something went wrong',
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="mx-auto max-w-6xl space-y-6 pb-10">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="mt-2 text-2xl font-bold tracking-tight">
                        {isEdit ? 'Edit Product' : 'Add New Product'}
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {isEdit ? 'Update your software product details and settings.' : 'Fill in the details to create a new software product.'}
                    </p>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => router.back()}
                >
                    <MoveLeft className="mr-2 h-4 w-4" />
                    Back to Products
                </Button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Basic Information */}
                <Card className="border shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <Package size={20} />
                            </div>
                            <div>
                                <CardTitle className="text-base">
                                    Basic Information
                                </CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Enter the main details of your software product.
                                </p>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label>Product Name *</Label>
                                <Input
                                    placeholder="E-commerce Management System"
                                    {...register('name', {
                                        required: 'Product name is required',
                                    })}
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive">
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label>Product Slug *</Label>
                                <Input
                                    placeholder="ecommerce-management-system"
                                    {...register('slug', {
                                        required: 'Product slug is required',
                                    })}
                                />
                                {errors.slug && (
                                    <p className="text-xs text-destructive">
                                        {errors.slug.message}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label>Product Category *</Label>
                                <Controller
                                    name="category"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="ecommerce">E-commerce Solutions</SelectItem>
                                                <SelectItem value="transport">Transport Management (TMS)</SelectItem>
                                                <SelectItem value="appointment">Appointment Management</SelectItem>
                                                <SelectItem value="hospital">Hospital Management</SelectItem>
                                                <SelectItem value="crm">CRM Software</SelectItem>
                                                <SelectItem value="erp">ERP Software</SelectItem>
                                                <SelectItem value="education">Education Management</SelectItem>
                                                <SelectItem value="business">Business Management</SelectItem>
                                                <SelectItem value="custom">Custom Software</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    )}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Product Type *</Label>
                                <Controller
                                    name="productType"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select product type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="web-application">Web Application</SelectItem>
                                                <SelectItem value="mobile-application">Mobile Application</SelectItem>
                                                <SelectItem value="saas">SaaS Platform</SelectItem>
                                                <SelectItem value="desktop">Desktop Software</SelectItem>
                                                <SelectItem value="api">API / Backend Solution</SelectItem>
                                                <SelectItem value="website">Website / Portal</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    )}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Short Description *</Label>
                            <Textarea
                                rows={2}
                                placeholder="Write a short introduction about your software..."
                                {...register('shortDescription', {
                                    required: 'Short description is required',
                                })}
                            />
                            {errors.shortDescription && (
                                <p className="text-xs text-destructive">
                                    {errors.shortDescription.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label>Detailed Description *</Label>
                            <Textarea
                                rows={6}
                                placeholder="Explain the software, business problems it solves, modules, functionality and benefits..."
                                {...register('description', {
                                    required: 'Detailed description is required',
                                })}
                            />
                            {errors.description && (
                                <p className="text-xs text-destructive">
                                    {errors.description.message}
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Pricing */}
                <Card className="border shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <IndianRupee size={20} />
                            </div>
                            <div>
                                <CardTitle className="text-base">
                                    Pricing & Licensing
                                </CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Configure your software pricing and license model.
                                </p>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="space-y-2">
                                <Label>Pricing Model *</Label>
                                <Controller
                                    name="pricingModel"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="one-time">One-time Payment</SelectItem>
                                                <SelectItem value="monthly">Monthly Subscription</SelectItem>
                                                <SelectItem value="yearly">Yearly Subscription</SelectItem>
                                                <SelectItem value="custom">Custom Pricing</SelectItem>
                                                <SelectItem value="free">Free</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    )}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Starting Price (₹)</Label>
                                <Input
                                    type="number"
                                    min="0"
                                    placeholder="49999"
                                    {...register('price', { valueAsNumber: true, min: 0 })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Compare Price (₹)</Label>
                                <Input
                                    type="number"
                                    min="0"
                                    placeholder="69999"
                                    {...register('comparePrice', { valueAsNumber: true, min: 0 })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>License Type</Label>
                            <Controller
                                name="licenseType"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="single">Single Business License</SelectItem>
                                            <SelectItem value="multi">Multi Business License</SelectItem>
                                            <SelectItem value="enterprise">Enterprise License</SelectItem>
                                            <SelectItem value="unlimited">Unlimited License</SelectItem>
                                            <SelectItem value="custom">Custom License</SelectItem>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Features */}
                <Card className="border shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <Layers size={20} />
                            </div>
                            <div>
                                <CardTitle className="text-base">Product Features</CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Add the modules and key features of your software.
                                </p>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-3">
                        {featureFields.map((field, index) => (
                            <div key={field.id} className="flex gap-2">
                                <Input
                                    placeholder={`Feature ${index + 1}: e.g. Order Management`}
                                    {...register(`features.${index}.value`)}
                                />
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                    onClick={() => remove(index)}
                                    disabled={featureFields.length === 1}
                                >
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        ))}

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => append({ value: '' })}
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Add Feature
                        </Button>
                    </CardContent>
                </Card>

                {/* Technology Stack */}
                <Card className="border shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <Code2 size={20} />
                            </div>
                            <div>
                                <CardTitle className="text-base">Technology Stack</CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Specify the technologies used to develop the product.
                                </p>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label>Frontend Technologies</Label>
                            <Input
                                placeholder="React.js, Next.js, Tailwind CSS"
                                {...register('frontendTechnologies')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Backend Technologies</Label>
                            <Input
                                placeholder="Node.js, Laravel, Express.js"
                                {...register('backendTechnologies')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Database</Label>
                            <Input
                                placeholder="MongoDB, MySQL, PostgreSQL"
                                {...register('database')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Other Technologies</Label>
                            <Input
                                placeholder="AWS, Docker, Redis, Razorpay"
                                {...register('otherTechnologies')}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Product Media */}
                <Card className="border shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <ImagePlus size={20} />
                            </div>
                            <div>
                                <CardTitle className="text-base">Product Media</CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Upload product thumbnail and application screenshots.
                                </p>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        <div className="space-y-3">
                            <Label>Product Thumbnail *</Label>

                            <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed bg-muted/30 p-5 transition hover:border-primary">
                                {thumbnailPreview ? (
                                    <img
                                        src={thumbnailPreview}
                                        alt="Product thumbnail"
                                        className="h-36 w-full rounded-lg object-contain"
                                    />
                                ) : (
                                    <>
                                        <ImagePlus className="mb-3 h-9 w-9 text-muted-foreground" />
                                        <p className="text-sm font-medium">
                                            Click to upload thumbnail
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            PNG, JPG or WEBP
                                        </p>
                                    </>
                                )}

                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    {...register('thumbnail')}
                                    onChange={event =>
                                        handleThumbnail(event.target.files?.[0])
                                    }
                                />
                            </label>
                        </div>

                        <Separator />

                        <div className="space-y-3">
                            <Label>Application Screenshots</Label>

                            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed p-5 text-sm text-muted-foreground hover:border-primary hover:text-primary">
                                <Plus size={18} />
                                Upload screenshots
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    className="hidden"
                                    onChange={event => {
                                        handleScreenshots(event.target.files)
                                        event.target.value = ''
                                    }}
                                />
                            </label>

                            {screenshotPreviews.length > 0 && (
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    {screenshotPreviews.map((src, index) => (
                                        <div key={`${src}-${index}`} className="group relative">
                                            <img
                                                src={src}
                                                alt={`Screenshot ${index + 1}`}
                                                className="h-28 w-full rounded-lg border object-cover"
                                            />
                                            <Button
                                                type="button"
                                                size="icon"
                                                variant="destructive"
                                                className="absolute right-1 top-1 h-7 w-7"
                                                onClick={() => removeScreenshot(index)}
                                            >
                                                <X size={14} />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Product Links */}
                <Card className="border shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <Globe size={20} />
                            </div>
                            <div>
                                <CardTitle className="text-base">Product Links</CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Add your live demo and supporting resources.
                                </p>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label>Live Demo URL</Label>
                            <Input
                                type="url"
                                placeholder="https://demo.example.com"
                                {...register('demoUrl')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Documentation URL</Label>
                            <Input
                                type="url"
                                placeholder="https://docs.example.com"
                                {...register('documentationUrl')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Product Website</Label>
                            <Input
                                type="url"
                                placeholder="https://example.com"
                                {...register('websiteUrl')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Video Demo URL</Label>
                            <Input
                                type="url"
                                placeholder="https://youtube.com/..."
                                {...register('videoUrl')}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Publishing Settings */}
                <Card className="border shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-base">Publishing Settings</CardTitle>
                        <p className="text-sm text-muted-foreground">
                            Control product visibility on your website.
                        </p>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <Label>Featured Product</Label>
                                <p className="text-xs text-muted-foreground">
                                    Highlight this product on your homepage.
                                </p>
                            </div>

                            <Controller
                                name="featured"
                                control={control}
                                render={({ field }) => (
                                    <Switch
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                )}
                            />
                        </div>

                        <Separator />

                        <div className="space-y-2">
                            <Label>Product Status</Label>
                            <Controller
                                name="status"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="draft">Draft</SelectItem>
                                            <SelectItem value="published">Published</SelectItem>
                                            <SelectItem value="archived">Archived</SelectItem>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Submit */}
                <div className="sticky bottom-4 z-10 flex flex-col justify-between gap-3 rounded-xl border bg-background/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center">
                    <p className="text-xs text-muted-foreground">
                        Fields marked with * are required.
                    </p>

                    <div className="flex gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => router.back()}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" disabled={loading}>
                            <Save className="mr-2 h-4 w-4" />
                            {loading
                                ? 'Saving...'
                                : initialData
                                    ? 'Update Product'
                                    : 'Save Product'}
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    )
}