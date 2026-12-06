import Link from "next/link";
import Image from "next/image";
import { apiFetcher } from "@/lib/apiFetcher";
import { ProductResponse } from "@/types/product";

const LIMIT = 12;
const MAX_PRODUCTS = 12;

const ArrowUpRight = () => (
    <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
    >
        <path
            d="M5 15 15 5M6 5h9v9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const ProductSlider = async () => {

    const response = await apiFetcher<ProductResponse>("/products", {
        method: "GET",
        params: {
            page: 1,
            limit: LIMIT,
        },
    });

    const products = response?.products || [];

    return (
        <section
            id="projects"
            aria-labelledby="projects-heading"
            className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-orange-100/40 blur-3xl" />

            <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-blue-100/30 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

                {/* Section heading */}
                <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
                    <div data-reveal-heading>
                        <span className="mb-4 inline-block text-xs font-semibold italic tracking-[0.2em] text-orange-600 sm:text-sm">
                            Our Latest Products
                        </span>

                        <h2
                            id="projects-heading"
                            className="text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl lg:text-7xl"
                        >
                            Ideas made
                            <br />

                            <span className="font-serif italic font-normal text-neutral-500">
                                into experiences.
                            </span>
                        </h2>
                    </div>

                    <p
                        data-reveal
                        className="max-w-xl text-base leading-7 text-neutral-600 sm:text-lg lg:max-w-md"
                    >
                        A glimpse at the kinds of digital products we can design
                        and build. Each project starts with your goals and is
                        shaped around your users.
                    </p>
                </div>

                {/* Initial loading skeleton */}
                {/* {isLoading && (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: LIMIT }).map((_, index) => (
                            <div
                                key={index}
                                className="animate-pulse overflow-hidden rounded-2xl border border-neutral-200 bg-white"
                            >
                                <div className="aspect-[16/10] bg-neutral-200" />

                                <div className="space-y-4 p-6">
                                    <div className="h-3 w-1/3 rounded bg-neutral-200" />
                                    <div className="h-6 w-3/4 rounded bg-neutral-200" />
                                    <div className="h-4 w-full rounded bg-neutral-200" />
                                    <div className="h-4 w-2/3 rounded bg-neutral-200" />
                                </div>
                            </div>
                        ))}
                    </div>
                )} */}

                {/* Error */}
                {/* {isError && !isLoading && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                        <p className="text-red-600">
                            Unable to load products. Please try again later.
                        </p>
                    </div>
                )} */}

                {/* Empty */}
                {/* {!isLoading && !isError && products.length === 0 && (
                    <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-10 text-center">
                        <p className="text-neutral-500">
                            No products available yet.
                        </p>
                    </div>
                )} */}

                {/* Product grid */}
                {products.length > 0 && (
                    <div
                        data-stagger
                        className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
                    >
                        {products.map((project: any, index: number) => (
                            <article
                                key={project._id ?? project.slug ?? index}
                                data-stagger-item
                                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-neutral-300 hover:shadow-xl hover:shadow-neutral-200/50"
                            >
                                {/* Image */}
                                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                                    {project.thumbnail ? (
                                        <Image
                                            src={`${process.env.ASSETS_URL}${project.thumbnail}`}
                                            alt={project.name || "Project preview"}
                                            fill
                                            unoptimized
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200">
                                            <span className="text-sm font-medium tracking-widest text-neutral-400">
                                                PROJECT PREVIEW
                                            </span>
                                        </div>
                                    )}

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                                    {/* Label */}
                                    <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-white backdrop-blur-md">
                                        SAMPLE CONCEPT
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="flex flex-1 flex-col p-5 sm:p-6">

                                    {/* Meta */}
                                    <div className="mb-5 flex items-center justify-between gap-3">
                                        <span className="text-xs font-semibold tracking-wider text-neutral-500">
                                            {project.category}
                                        </span>

                                        <span className="text-sm font-medium text-neutral-400">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="mb-3 text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl">
                                        {project.name}
                                    </h3>

                                    {/* Description */}
                                    <p className="mb-6 text-sm leading-7 text-neutral-600 sm:text-base">
                                        {project.shortDescription}
                                    </p>

                                    {/* Link */}
                                    <div className="mt-auto pt-2">
                                        <Link
                                            href="/contact"
                                            aria-label={`Discuss a project like ${project.slug}`}
                                            className="group/link inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 transition-colors hover:text-orange-600"
                                        >
                                            Discuss a project like this
                                            <ArrowUpRight />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* Infinite scroll trigger - AFTER PRODUCT GRID */}
                {/* {initialized && hasMore && products.length > 0 && (
                    <div
                        ref={observerRef}
                        className="flex min-h-20 items-center justify-center py-6"
                    >
                        {loadingMore && (
                            <div className="flex items-center gap-3 text-sm text-neutral-500">
                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-neutral-300 border-t-orange-600" />
                                Loading more products...
                            </div>
                        )}
                    </div>
                )} */}

                {/* Loading more */}
                {/* {loadingMore && (
                    <div className="flex items-center justify-center gap-3 py-6 text-sm text-neutral-500">
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-neutral-300 border-t-orange-600" />
                        Loading more products...
                    </div>
                )} */}

                {/* Bottom action */}
                <div className="mt-12 flex justify-center sm:mt-16">
                    <Link
                        href="/products"
                        className="group inline-flex items-center gap-3 rounded-full bg-neutral-900 px-7 py-4 text-sm font-semibold !text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-600/20"
                    >
                        Explore our products
                        <ArrowUpRight />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProductSlider;