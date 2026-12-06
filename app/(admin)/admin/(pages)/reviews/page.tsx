
'use client'

import { useMemo, useState } from 'react'
import {
    Search,
    Star,
    MessageSquare,
    CheckCircle2,
    Clock,
    ThumbsUp,
    MoreHorizontal,
    Eye,
    Trash2,
    Check,
    X,
    Filter,
    CalendarDays,
    UserRound,
    Package,
    Image as ImageIcon,
} from 'lucide-react'

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

const initialReviews = [
    {
        id: 'REV-1001',
        customer: 'Rahul Sharma',
        email: 'rahul@gmail.com',
        product: 'Premium Cotton T-Shirt',
        rating: 5,
        title: 'Excellent product quality!',
        comment: 'The fabric quality is really good. The fitting is perfect and delivery was also fast. Highly recommended!',
        date: '2026-11-20',
        status: 'approved',
        helpful: 12,
        images: 2,
    },
    {
        id: 'REV-1002',
        customer: 'Priya Verma',
        email: 'priya@gmail.com',
        product: 'Traditional Designer Bangles',
        rating: 4,
        title: 'Beautiful design',
        comment: 'The bangles look beautiful and packaging was good. Slightly different from the pictures but overall nice.',
        date: '2026-11-19',
        status: 'pending',
        helpful: 8,
        images: 1,
    },
    {
        id: 'REV-1003',
        customer: 'Amit Kumar',
        email: 'amit@gmail.com',
        product: 'Casual Sports Shoes',
        rating: 2,
        title: 'Not satisfied',
        comment: 'The shoes are comfortable but the size is not accurate. I received a larger size than expected.',
        date: '2026-11-18',
        status: 'pending',
        helpful: 2,
        images: 0,
    },
    {
        id: 'REV-1004',
        customer: 'Neha Singh',
        email: 'neha@gmail.com',
        product: 'Floral Kids Frock',
        rating: 5,
        title: 'Loved it!',
        comment: 'Bought this for my daughter. The quality and design are amazing. Will order again.',
        date: '2026-11-17',
        status: 'approved',
        helpful: 15,
        images: 3,
    },
    {
        id: 'REV-1005',
        customer: 'Vikas Gupta',
        email: 'vikas@gmail.com',
        product: 'Oversized Graphic T-Shirt',
        rating: 3,
        title: 'Average experience',
        comment: 'Product is okay for the price. Delivery took longer than expected.',
        date: '2026-11-16',
        status: 'rejected',
        helpful: 1,
        images: 0,
    },
]

type Review = typeof initialReviews[number]
type ReviewStatus = 'approved' | 'pending' | 'rejected'

const statusStyles: Record<ReviewStatus, string> = {
    approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    rejected: 'bg-red-50 text-red-700 border-red-200',
}

function RatingStars({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={14}
                    className={star <= rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-200'
                    }
                />
            ))}
        </div>
    )
}

export default function ReviewsPage() {
    const [reviews, setReviews] = useState<Review[]>(initialReviews)
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [ratingFilter, setRatingFilter] = useState('all')
    const [selectedReview, setSelectedReview] = useState<Review | null>(null)

    const filteredReviews = useMemo(() => {
        return reviews.filter((review) => {
            const searchMatch =
                review.customer.toLowerCase().includes(search.toLowerCase()) ||
                review.product.toLowerCase().includes(search.toLowerCase()) ||
                review.title.toLowerCase().includes(search.toLowerCase())

            const statusMatch =
                statusFilter === 'all' || review.status === statusFilter

            const ratingMatch =
                ratingFilter === 'all' || review.rating === Number(ratingFilter)

            return searchMatch && statusMatch && ratingMatch
        })
    }, [reviews, search, statusFilter, ratingFilter])

    const stats = [
        {
            label: 'Total Reviews',
            value: reviews.length,
            icon: MessageSquare,
            color: 'bg-blue-50 text-blue-600',
        },
        {
            label: 'Approved Reviews',
            value: reviews.filter(r => r.status === 'approved').length,
            icon: CheckCircle2,
            color: 'bg-emerald-50 text-emerald-600',
        },
        {
            label: 'Pending Reviews',
            value: reviews.filter(r => r.status === 'pending').length,
            icon: Clock,
            color: 'bg-amber-50 text-amber-600',
        },
        {
            label: 'Average Rating',
            value: reviews.length
                ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
                : '0.0',
            icon: Star,
            color: 'bg-purple-50 text-purple-600',
        },
    ]

    const updateStatus = (id: string, status: ReviewStatus) => {
        setReviews(prev =>
            prev.map(review =>
                review.id === id ? { ...review, status } : review
            )
        )

        setSelectedReview(prev =>
            prev?.id === id ? { ...prev, status } : prev
        )
    }

    const deleteReview = (id: string) => {
        setReviews(prev => prev.filter(review => review.id !== id))
        setSelectedReview(null)
    }

    return (
        <div className="space-y-6 p-4 md:p-6">

            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Reviews
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage customer feedback and product ratings.
                    </p>
                </div>

                <Button variant="outline" className="gap-2">
                    <CalendarDays size={16} />
                    All Reviews
                </Button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon

                    return (
                        <div
                            key={stat.label}
                            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">
                                        {stat.label}
                                    </p>
                                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                                        {stat.value}
                                    </h3>
                                </div>

                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}>
                                    <Icon size={21} />
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Rating Distribution */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="font-semibold text-slate-900">
                    Rating Distribution
                </h2>

                <div className="mt-4 space-y-3">
                    {[5, 4, 3, 2, 1].map((rating) => {
                        const count = reviews.filter(r => r.rating === rating).length
                        const percentage = reviews.length
                            ? (count / reviews.length) * 100
                            : 0

                        return (
                            <div key={rating} className="flex items-center gap-3">
                                <div className="flex w-12 items-center gap-1 text-sm text-slate-600">
                                    {rating}
                                    <Star size={13} className="fill-amber-400 text-amber-400" />
                                </div>

                                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className="h-full rounded-full bg-amber-400 transition-all"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>

                                <span className="w-8 text-right text-xs text-slate-500">
                                    {count}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Filters */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                    <div className="relative flex-1">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by customer, product or review..."
                            className="pl-9"
                        />
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative">
                            <Filter
                                size={15}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="h-10 w-full rounded-md border border-slate-200 bg-white pl-9 pr-8 text-sm outline-none focus:ring-2 focus:ring-green-500 sm:w-40"
                            >
                                <option value="all">All Status</option>
                                <option value="approved">Approved</option>
                                <option value="pending">Pending</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </div>

                        <select
                            value={ratingFilter}
                            onChange={(e) => setRatingFilter(e.target.value)}
                            className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-green-500 sm:w-36"
                        >
                            <option value="all">All Ratings</option>
                            {[5, 4, 3, 2, 1].map(rating => (
                                <option key={rating} value={rating}>
                                    {rating} Stars
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Reviews Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                    <div>
                        <h2 className="font-semibold text-slate-900">
                            Customer Reviews
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            {filteredReviews.length} reviews found
                        </p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                            <tr>
                                <th className="px-5 py-3 font-semibold">Customer</th>
                                <th className="px-5 py-3 font-semibold">Product / Review</th>
                                <th className="px-5 py-3 font-semibold">Rating</th>
                                <th className="px-5 py-3 font-semibold">Date</th>
                                <th className="px-5 py-3 font-semibold">Status</th>
                                <th className="px-5 py-3 text-right font-semibold">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {filteredReviews.map((review) => (
                                <tr key={review.id} className="transition hover:bg-slate-50/70">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-sm font-semibold text-green-700">
                                                {review.customer.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-800">
                                                    {review.customer}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {review.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <p className="text-sm font-medium text-slate-800">
                                            {review.product}
                                        </p>
                                        <p className="mt-1 max-w-[260px] truncate text-xs text-slate-500">
                                            {review.title}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <RatingStars rating={review.rating} />
                                            <span className="text-xs font-semibold text-slate-600">
                                                {review.rating}.0
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-500">
                                        {new Date(review.date).toLocaleDateString('en-IN')}
                                    </td>

                                    <td className="px-5 py-4">
                                        <Badge
                                            variant="outline"
                                            className={`capitalize ${statusStyles[review.status as ReviewStatus]}`}
                                        >
                                            {review.status}
                                        </Badge>
                                    </td>

                                    <td className="px-5 py-4 text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal size={18} />
                                                </Button>
                                            </DropdownMenuTrigger>

                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onSelect={() => setSelectedReview(review)}>
                                                    <Eye size={15} className="mr-2" />
                                                    View Details
                                                </DropdownMenuItem>

                                                {review.status !== 'approved' && (
                                                    <DropdownMenuItem onSelect={() => updateStatus(review.id, 'approved')}>
                                                        <Check size={15} className="mr-2 text-emerald-600" />
                                                        Approve Review
                                                    </DropdownMenuItem>
                                                )}

                                                {review.status !== 'rejected' && (
                                                    <DropdownMenuItem onSelect={() => updateStatus(review.id, 'rejected')}>
                                                        <X size={15} className="mr-2 text-red-600" />
                                                        Reject Review
                                                    </DropdownMenuItem>
                                                )}

                                                <DropdownMenuItem
                                                    onSelect={() => deleteReview(review.id)}
                                                    className="text-red-600 focus:text-red-600"
                                                >
                                                    <Trash2 size={15} className="mr-2" />
                                                    Delete Review
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            ))}

                            {filteredReviews.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-5 py-12 text-center">
                                        <MessageSquare className="mx-auto mb-3 text-slate-300" size={32} />
                                        <p className="font-medium text-slate-700">
                                            No reviews found
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Try changing your search or filters.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Review Details Dialog */}
            <Dialog
                open={selectedReview !== null}
                onOpenChange={(open) => {
                    if (!open) setSelectedReview(null)
                }}
            >
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[520px]">
                    {selectedReview && (
                        <>
                            <DialogHeader>
                                <DialogTitle>Review Details</DialogTitle>
                                <DialogDescription>
                                    Review ID: {selectedReview.id}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-5">
                                {/* Customer */}
                                <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
                                        {selectedReview.customer.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900">
                                            {selectedReview.customer}
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            {selectedReview.email}
                                        </p>
                                    </div>
                                </div>

                                {/* Product */}
                                <div>
                                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                        Product
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                                            <Package size={19} className="text-slate-500" />
                                        </div>
                                        <p className="text-sm font-medium text-slate-800">
                                            {selectedReview.product}
                                        </p>
                                    </div>
                                </div>

                                {/* Rating */}
                                <div>
                                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                        Rating
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <RatingStars rating={selectedReview.rating} />
                                        <span className="text-sm font-semibold text-slate-700">
                                            {selectedReview.rating}/5
                                        </span>
                                    </div>
                                </div>

                                {/* Review content */}
                                <div className="rounded-xl border border-slate-200 p-4">
                                    <p className="font-semibold text-slate-900">
                                        {selectedReview.title}
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        {selectedReview.comment}
                                    </p>
                                </div>

                                {/* Review information */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="rounded-lg bg-slate-50 p-3">
                                        <p className="text-xs text-slate-500">Helpful votes</p>
                                        <p className="mt-1 flex items-center gap-2 font-semibold text-slate-800">
                                            <ThumbsUp size={15} />
                                            {selectedReview.helpful}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-slate-50 p-3">
                                        <p className="text-xs text-slate-500">Customer images</p>
                                        <p className="mt-1 flex items-center gap-2 font-semibold text-slate-800">
                                            <ImageIcon size={15} />
                                            {selectedReview.images}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                    <Badge
                                        variant="outline"
                                        className={statusStyles[selectedReview.status as ReviewStatus]}
                                    >
                                        {selectedReview.status}
                                    </Badge>

                                    <div className="flex flex-wrap justify-end gap-2">
                                        {selectedReview.status !== 'rejected' && (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => updateStatus(selectedReview.id, 'rejected')}
                                            >
                                                Reject
                                            </Button>
                                        )}

                                        {selectedReview.status !== 'approved' && (
                                            <Button
                                                size="sm"
                                                onClick={() => updateStatus(selectedReview.id, 'approved')}
                                                className="bg-green-600 hover:bg-green-700"
                                            >
                                                Approve
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    )
}
