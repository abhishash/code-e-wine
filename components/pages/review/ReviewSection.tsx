
'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
    Star,
    BadgeCheck,
    ArrowUpRight,
    Quote,
    Plus,
    X,
    Send,
    Heart,
} from 'lucide-react'

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'

type Review = {
    id: number
    name: string
    role: string
    avatar: string
    rating: number
    title: string
    comment: string
    date: string
    verified: boolean
}

const initialReviews: Review[] = [
    {
        id: 1,
        name: 'Rahul Sharma',
        role: 'Verified Customer',
        avatar: 'https://i.pravatar.cc/120?img=12',
        rating: 5,
        title: 'Exactly what I was looking for.',
        comment:
            'The overall experience was genuinely impressive. Everything feels thoughtfully designed, works smoothly, and delivers exactly what I expected. Definitely one of my best purchases.',
        date: '20 Nov 2026',
        verified: true,
    },
    {
        id: 2,
        name: 'Priya Singh',
        role: 'Verified Customer',
        avatar: 'https://i.pravatar.cc/120?img=47',
        rating: 5,
        title: 'A wonderful experience!',
        comment:
            'From the first interaction to the final experience, everything was seamless. The quality and attention to detail really stand out.',
        date: '18 Nov 2026',
        verified: true,
    },
    {
        id: 3,
        name: 'Amit Kumar',
        role: 'Verified Customer',
        avatar: 'https://i.pravatar.cc/120?img=11',
        rating: 5,
        title: 'Worth every penny.',
        comment:
            'Great quality, excellent experience and a smooth overall process. I would happily recommend it to others.',
        date: '15 Nov 2026',
        verified: true,
    },
    {
        id: 4,
        name: 'Neha Verma',
        role: 'Customer',
        avatar: 'https://i.pravatar.cc/120?img=44',
        rating: 4,
        title: 'Good experience overall.',
        comment:
            'Really nice experience. The quality is good and everything was as described. Looking forward to exploring more.',
        date: '12 Nov 2026',
        verified: false,
    },
]

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
}

function Rating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((item) => (
                <Star
                    key={item}
                    size={13}
                    className={
                        item <= rating
                            ? 'fill-[#a5cf55] text-[#a5cf55]'
                            : 'text-gray-300'
                    }
                />
            ))}
        </div>
    )
}

export default function ReviewSection() {
    const [reviews, setReviews] = useState(initialReviews)
    const [rating, setRating] = useState(5)
    const [showAll, setShowAll] = useState(false)

    const [isModalOpen, setIsModalOpen] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        rating: 5,
        comment: '',
    })

    const handleSubmitReview = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!formData.name.trim() || !formData.comment.trim()) return

        const newReview = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            rating: formData.rating,
            comment: formData.comment,
            date: new Date().toISOString(),
            verified: false,
        }

        setFormData({
            name: '',
            email: '',
            rating: 5,
            comment: '',
        })
        setIsModalOpen(false)
    }

    const [form, setForm] = useState({
        name: '',
        title: '',
        comment: '',
    })


    const featuredReview = reviews[0]
    const otherReviews = reviews.slice(1)
    const visibleReviews = showAll
        ? otherReviews
        : otherReviews.slice(0, 3)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const newReview: Review = {
            id: Date.now(),
            name: form.name.trim(),
            role: 'Customer',
            avatar: `https://i.pravatar.cc/120?u=${Date.now()}`,
            rating,
            title: form.title.trim(),
            comment: form.comment.trim(),
            date: new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
            }),
            verified: false,
        }

        setReviews((prev) => [newReview, ...prev])
        setForm({ name: '', title: '', comment: '' })
        setRating(5)
        setIsModalOpen(false)
    }

    return (
        <section className="relative overflow-hidden bg-[#f7f8f4] py-20 sm:py-24">

            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                {/* Section Introduction */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 grid gap-8 md:grid-cols-2 md:items-end"
                >
                    <div>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-9 bg-primary" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                                Voices of our customers
                            </span>
                        </div>

                        <h2 className="max-w-xl text-4xl font-medium leading-[1.15] tracking-tight text-[#20241e] sm:text-5xl lg:text-[58px]">
                            Not just our words.
                            <br />
                            <span className="font-serif italic text-primary">
                                Their experience.
                            </span>
                        </h2>
                    </div>

                    <div className="flex flex-col justify-between gap-6 md:items-end">
                        <p className="max-w-md text-sm leading-7 text-[#777c72] md:text-right">
                            Every experience tells a story. Explore what our
                            customers have to say about their journey with us.
                            Real feedback, genuine experiences.
                        </p>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="group inline-flex items-center gap-3 border-b border-[#252a22] pb-2 text-sm font-semibold text-[#252a22] transition hover:border-primary hover:text-primary"
                        >
                            Share your experience
                            <ArrowUpRight
                                size={17}
                                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </button>
                    </div>
                </motion.div>

                {/* Featured Review */}
                {featuredReview && (
                    <motion.article
                        key={featuredReview.id}
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative mb-5 overflow-hidden rounded-[28px] bg-[#20251f] p-7 text-white sm:p-10 lg:p-14"
                    >
                        <Quote
                            className="absolute -right-4 -top-8 text-white/[0.035]"
                            size={230}
                            strokeWidth={1}
                        />

                        <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_280px] lg:items-end">

                            <div>
                                <div className="mb-8 flex flex-wrap items-center gap-4">
                                    <span className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b4d878]">
                                        Featured story
                                    </span>

                                    <Rating rating={featuredReview.rating} />
                                </div>

                                <h3 className="max-w-3xl text-2xl font-medium leading-snug tracking-tight sm:text-3xl lg:text-4xl">
                                    &ldquo;{featuredReview.title}&rdquo;
                                </h3>

                                <p className="mt-5 max-w-2xl text-sm leading-8 text-white/60 sm:text-base">
                                    {featuredReview.comment}
                                </p>

                                <div className="mt-9 flex items-center gap-4">
                                    <img
                                        src={featuredReview.avatar}
                                        alt={featuredReview.name}
                                        className="h-12 w-12 rounded-full border border-white/20 object-cover"
                                    />

                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            {featuredReview.name}
                                        </p>
                                        <div className="mt-1 flex items-center gap-2">
                                            <span className="text-xs text-white/40">
                                                {featuredReview.role}
                                            </span>

                                            {featuredReview.verified && (
                                                <BadgeCheck
                                                    size={13}
                                                    className="text-[#b4d878]"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                                <span className="block text-5xl font-light tracking-tight text-[#b4d878]">
                                    0{reviews.length}
                                </span>
                                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/45">
                                    Customer stories
                                </p>
                                <p className="mt-5 text-xs text-white/40">
                                    {featuredReview.date}
                                </p>
                            </div>
                        </div>
                    </motion.article>
                )}

                {/* Customer Review Grid */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                    {visibleReviews.map((review, index) => (
                        <motion.article
                            key={review.id}
                            layout
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            whileHover={{ y: -5 }}
                            className="group flex min-h-[290px] flex-col justify-between rounded-[22px] border border-[#e9ebe4] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_15px_45px_rgba(25,35,20,0.07)] sm:p-8"
                        >
                            <div>
                                <div className="mb-7 flex items-center justify-between">
                                    <Rating rating={review.rating} />

                                    <Quote
                                        size={24}
                                        strokeWidth={1.3}
                                        className="text-[#dce5ce] transition group-hover:text-primary"
                                    />
                                </div>

                                <h3 className="text-xl font-medium tracking-tight text-[#252a23]">
                                    {review.title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-[#777d73]">
                                    {review.comment}
                                </p>
                            </div>

                            <div className="mt-8 flex items-center justify-between border-t border-[#edf0e9] pt-5">
                                <div className="flex items-center gap-3">
                                    <img
                                        src={review.avatar}
                                        alt={review.name}
                                        className="h-10 w-10 rounded-full object-cover"
                                    />

                                    <div>
                                        <p className="text-xs font-bold text-[#292e27]">
                                            {review.name}
                                        </p>

                                        <p className="mt-1 flex items-center gap-1 text-[10px] text-[#969b90]">
                                            {review.verified && (
                                                <>
                                                    <BadgeCheck size={12} className="text-primary" />
                                                    Verified customer
                                                </>
                                            )}

                                            {!review.verified && review.role}
                                        </p>
                                    </div>
                                </div>

                                <span className="text-[10px] text-[#a1a59d]">
                                    {review.date}
                                </span>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* View More */}
                {otherReviews.length > 3 && (
                    <div className="mt-10 flex justify-center">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="group inline-flex items-center gap-3 rounded-full border border-[#dfe3d9] px-7 py-3.5 text-xs font-bold text-[#343a30] transition hover:border-primary hover:text-primary"
                        >
                            {showAll ? 'Show less reviews' : 'Explore more reviews'}

                            <ArrowUpRight
                                size={15}
                                className={`transition-transform ${showAll ? 'rotate-180' : 'group-hover:translate-x-1'
                                    }`}
                            />
                        </button>
                    </div>
                )}

                {/* Bottom Invitation */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative mt-20 flex flex-col items-start justify-between gap-7 overflow-hidden border-t border-[#dfe3d9] pt-10 sm:flex-row sm:items-center"
                >
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-primary">
                            <Heart size={15} />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                                Your voice matters
                            </span>
                        </div>

                        <h3 className="text-2xl font-medium tracking-tight text-[#22271f] sm:text-3xl">
                            Had a great experience?
                            <br />
                            <span className="font-serif italic text-primary">
                                Tell the world about it.
                            </span>
                        </h3>
                    </div>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="group inline-flex items-center gap-4 rounded-full bg-[#20251f] px-7 py-4 text-xs font-semibold text-white transition hover:bg-primary"
                    >
                        Leave a review
                        <ArrowUpRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </button>
                </motion.div>
            </div>

            {/* Review Modal */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="sm:max-w-[520px] rounded-2xl border-0 p-0 overflow-hidden">
                    <div className="bg-[#f5f5ef] px-6 py-7 sm:px-8">
                        <DialogHeader className="text-left">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                                Customer feedback
                            </p>

                            <DialogTitle className="mt-2 text-3xl font-semibold tracking-tight text-[#171717]">
                                Share your <span className="font-serif italic text-primary">experience.</span>
                            </DialogTitle>

                            <DialogDescription className="mt-2 text-sm leading-6 text-neutral-500">
                                Tell others what you think about this product. Your feedback helps
                                other customers make better decisions.
                            </DialogDescription>
                        </DialogHeader>
                    </div>

                    <form onSubmit={handleSubmitReview} className="space-y-5 px-6 py-6 sm:px-8">
                        {/* Name */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-800">
                                Your name
                            </label>

                            <input
                                required
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                                }
                                placeholder="Enter your name"
                                className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                            />
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-800">
                                Email address <span className="text-neutral-400">(optional)</span>
                            </label>

                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                                }
                                placeholder="you@example.com"
                                className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                            />
                        </div>

                        {/* Rating */}
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-neutral-800">
                                Your rating
                            </label>

                            <div className="flex items-center gap-2">
                                {Array.from({ length: 5 }).map((_, index) => {
                                    const rating = index + 1
                                    const active = rating <= formData.rating

                                    return (
                                        <button
                                            key={rating}
                                            type="button"
                                            onClick={() =>
                                                setFormData((prev) => ({ ...prev, rating }))
                                            }
                                            aria-label={`Rate ${rating} out of 5`}
                                            className="transition hover:scale-110"
                                        >
                                            <Star
                                                className={`h-7 w-7 ${active
                                                    ? 'fill-amber-400 text-amber-400'
                                                    : 'text-neutral-300'
                                                    }`}
                                            />
                                        </button>
                                    )
                                })}

                                <span className="ml-2 text-sm font-medium text-neutral-500">
                                    {formData.rating}/5
                                </span>
                            </div>
                        </div>

                        {/* Review */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-800">
                                Your review
                            </label>

                            <textarea
                                required
                                rows={4}
                                value={formData.comment}
                                onChange={(e) =>
                                    setFormData((prev) => ({ ...prev, comment: e.target.value }))
                                }
                                placeholder="What did you like or dislike?"
                                className="w-full resize-none rounded-xl border border-neutral-200 bg-white p-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 text-sm font-semibold text-white transition hover:bg-primary"
                        >
                            Submit review
                            <ArrowUpRight className="h-4 w-4" />
                        </button>

                        <p className="text-center text-xs text-neutral-400">
                            Thank you for taking the time to share your feedback.
                        </p>
                    </form>
                </DialogContent>
            </Dialog>
        </section>
    )
}
