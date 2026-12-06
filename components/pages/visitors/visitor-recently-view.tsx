'use client';

import DataTable from "@/components/common/DataTable"
import { useMemo, useState } from 'react'
import { MapPin } from 'lucide-react'
import { DataTableColumn } from '@/components/common/DataTable'
import { formatDate } from '@/lib/formatDate'
import Link from 'next/link'
import { MoreHorizontal, Pencil, Eye, Trash2, Globe, Archive } from 'lucide-react'

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { toast } from '@/components/ui/toast'
import { Pagination, Product } from '@/types/product'
import { useGetVisitorsQuery, Visitor } from "@/lib/redux/features/visitorsApi";

const VisitorRecentlyView: React.FC = () => {
    const [search, setSearch] = useState('')
    const {
        data: visitorResponse,
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useGetVisitorsQuery({
        page: 1,
        limit: 10,
    });

    const visitors = visitorResponse?.data ?? [];
    const Pagination = visitorResponse?.pagination as Pagination | undefined;

    const columns = useMemo<DataTableColumn<Visitor>[]>(() => [
        {
            key: 'location',
            title: 'Visitor Location',
            render: (location) => {
                const locationData = location?.location;
                return (
                    <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-slate-400" />
                        <span className="whitespace-nowrap text-xs font-semibold text-slate-700">{`${locationData?.city},${locationData?.state},${locationData?.country}`}</span>
                    </div>
                )
            }
        },
        {
            key: 'ipAddress',
            title: 'IP Address',
        },
        {
            key: 'device',
            title: 'Device',
            render: (visitor) => (
                <span className="flex items-center gap-2 text-xs text-slate-600">
                    {visitor?.device}
                </span>
            ),
        },
        {
            key: 'browser',
            title: 'Browser',
            render: (visitor) => (
                <span className="flex items-center gap-2 text-xs text-slate-600">
                    {visitor?.browser}
                </span>
            ),
        },
        {
            key: 'page',
            title: 'Visited Page',
        },
        {
            key: 'updatedAt',
            title: 'Last Active',
            render: (product) => <span className="text-nowrap">{formatDate(product.updatedAt)}</span>,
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
                            aria-label={`Actions for ${product.ipAddress}`}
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

                        <DropdownMenuItem>
                            <Link
                                href={`/products/${product._id}`}
                                className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1 text-xs font-medium text-slate-600 outline-none transition-colors hover:bg-violet-50 hover:text-violet-700 focus:bg-violet-50 focus:text-violet-700"
                            >
                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                                    <Eye size={15} />
                                </span>
                                <span className="flex-1">View Details</span>
                            </Link>
                        </DropdownMenuItem>

                        {/* Danger Zone */}

                        <DropdownMenuItem>
                            <button
                                // onClick={() => setSelectedProduct(product)}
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
        <DataTable
            columns={columns}
            data={visitors}
            loading={isLoading}
            pageSize={Pagination?.limit || 10}
            search={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search Visitors..."
            getRowId={(product) => product._id}
            emptyMessage="No visitor found."
        />
    )
}

export default VisitorRecentlyView