
'use client'

import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import type { ReactNode } from 'react'

export interface DataTableColumn<T> {
    key: string
    title: string
    render?: (row: T, index: number) => ReactNode
    className?: string
    headerClassName?: string
}

interface DataTableProps<T> {
    columns: DataTableColumn<T>[]
    data: T[]
    loading?: boolean
    searchPlaceholder?: string
    search: string
    onSearchChange: (value: string) => void
    getRowId?: (row: T, index: number) => string | number
    pageSize?: number
    emptyMessage?: string
}

export default function DataTable<T>({
    columns,
    data,
    loading = false,
    searchPlaceholder = 'Search...',
    search,
    onSearchChange,
    getRowId,
    pageSize = 10,
    emptyMessage = 'No records found.',
}: DataTableProps<T>) {
    const [currentPage, setCurrentPage] = useState(1)

    // Client-side pagination
    const totalPages = Math.max(
        1,
        Math.ceil(data.length / pageSize)
    )

    const currentData = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize
        return data.slice(startIndex, startIndex + pageSize)
    }, [data, currentPage, pageSize])

    const startItem = data.length
        ? (currentPage - 1) * pageSize + 1
        : 0

    const endItem = Math.min(
        currentPage * pageSize,
        data.length
    )

    const changePage = (page: number) => {
        setCurrentPage(Math.min(Math.max(page, 1), totalPages))
    }

    const handleSearchChange = (value: string) => {
        onSearchChange(value)
        setCurrentPage(1)
    }

    return (
        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

            {/* Search toolbar */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                <div>
                    <h2 className="font-bold text-slate-900">
                        Records
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                        Manage your records
                    </p>
                </div>

                <label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 sm:w-64">
                    <Search
                        size={16}
                        className="shrink-0 text-slate-400"
                    />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) =>
                            handleSearchChange(event.target.value)
                        }
                        placeholder={searchPlaceholder}
                        className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
                    />
                </label>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">
                    <thead className="bg-slate-50/70">
                        <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    className={`px-5 py-4 ${column.headerClassName || ''}`}
                                >
                                    {column.title}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="p-10 text-center text-sm text-slate-400"
                                >
                                    Loading...
                                </td>
                            </tr>
                        ) : currentData.length > 0 ? (
                            currentData.map((row, index) => {
                                const rowIndex =
                                    (currentPage - 1) * pageSize + index

                                return (
                                    <tr
                                        key={getRowId?.(row, rowIndex) ?? rowIndex}
                                        className="transition hover:bg-slate-50/70"
                                    >
                                        {columns.map((column) => (
                                            <td
                                                key={column.key}
                                                className={`px-5 py-4 text-xs text-slate-600 ${column.className || ''}`}
                                            >
                                                {column.render
                                                    ? column.render(row, rowIndex)
                                                    : String(
                                                        (row as Record<string, unknown>)[column.key] ?? '-'
                                                    )}
                                            </td>
                                        ))}
                                    </tr>
                                )
                            })
                        ) : (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="p-10 text-center text-sm text-slate-400"
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {!loading && data.length > 0 && (
                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-4 text-xs text-slate-500 sm:flex-row">
                    <span>
                        Showing{' '}
                        <strong className="font-bold text-primary">
                            {startItem}
                        </strong>
                        {' '}to{' '}
                        <strong className="font-bold text-primary">
                            {endItem}
                        </strong>
                        {' '}of{' '}
                        <strong className="font-bold text-primary">
                            {data.length}
                        </strong>
                        {' '}records
                    </span>

                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() => changePage(currentPage - 1)}
                            className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Previous page"
                        >
                            <ChevronLeft size={15} />
                        </button>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map((page) => (
                            <button
                                type="button"
                                key={page}
                                onClick={() => changePage(page)}
                                className={`rounded-lg px-3 py-2 font-medium ${
                                    currentPage === page
                                        ? 'bg-primary text-white'
                                        : 'hover:bg-slate-100'
                                }`}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() => changePage(currentPage + 1)}
                            className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Next page"
                        >
                            <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}
        </section>
    )
}
