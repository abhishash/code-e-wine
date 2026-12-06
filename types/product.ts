
export type PricingModel =
    | 'one-time'
    | 'monthly'
    | 'yearly'
    | 'custom'
    | 'free'

export type LicenseType =
    | 'single'
    | 'multiple'
    | 'unlimited'

export type ProductCategory =
    | 'ecommerce'
    | 'transport'
    | 'appointment'
    | 'hospital'
    | 'crm'
    | 'erp'
    | 'education'
    | 'business'
    | 'custom'

export type ProductType =
    | 'web-application'
    | 'mobile-application'
    | 'saas'
    | 'desktop'
    | 'api'
    | 'website'

export type ProductStatus =
    | 'draft'
    | 'published'
    | 'archived'

export interface ProductPricing {
    model: PricingModel
    price: number
    comparePrice: number
    licenseType: LicenseType
}

export interface ProductTechnologies {
    frontend: string[]
    backend: string[]
    database: string[]
    others: string[]
}

export interface ProductLinks {
    demo: string
    documentation: string
    website: string
    video: string
}

export interface Product {
    _id: string
    name: string
    slug: string
    category: ProductCategory
    productType: ProductType
    shortDescription: string
    description: string
    pricing: ProductPricing
    technologies: ProductTechnologies
    links: ProductLinks
    features: string[]
    thumbnail: string
    screenshots: string[]
    featured: boolean
    status: ProductStatus
    createdAt: string
    updatedAt: string
    __v: number
}


export interface Pricing {
    // Update according to your actual API response
    [key: string]: string | number | boolean | null | undefined;
}

export interface Technologies {
    [key: string]: string | string[] | undefined;
}

export interface ProductLinks {
    [key: string]: string | undefined;
}


export interface Pagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface ProductResponse {
    success: boolean;
    products: Product[];
    pagination: Pagination;
}
