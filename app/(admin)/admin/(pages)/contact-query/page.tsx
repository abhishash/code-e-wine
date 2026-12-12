'use client'

import { useMemo, useState } from 'react'
import {
    Search,
    MessageSquare,
    Mail,
    Phone,
    Clock3,
    CheckCircle2,
    AlertCircle,
    Eye,
    MoreHorizontal,
    Trash2,
    Reply,
    CalendarDays,
    X,
    Inbox,
} from 'lucide-react'

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ContactStatus, IContactQuery, useGetContactInfoQuery } from '@/lib/redux/features/contactApi'
import DataTable, { DataTableColumn } from '@/components/common/DataTable'
import { formatDate } from '@/lib/formatDate'

const statusStyles: Record<string, string> = {
    new: 'bg-blue-50 text-blue-700 border-blue-100',
    'in-progress': 'bg-amber-50 text-amber-700 border-amber-100',
    resolved: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    closed: 'bg-slate-100 text-slate-600 border-slate-200',
}

const ContactQueriesPage = () => {
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [selectedQuery, setSelectedQuery] = useState<IContactQuery | null>(null)
    // const [queryList, setQueryList] = useState<Query[]>(queries)
    const { data, isLoading } = useGetContactInfoQuery();
    const queryList = data?.data || [];
    const pagination = data?.pagination;
   
    const counts = {
        total: queryList.length,
        new: queryList.filter(q => q.status === 'new').length,
        progress: queryList.filter(q => q.status === 'in-progress').length,
        resolved: queryList.filter(q => q.status === 'resolved').length,
    }

    const updateStatus = (id: string, status: ContactStatus) => {
        // setQueryList(prev =>
        //     prev.map(query =>
        //         query.id === id
        //             ? { ...query, status }
        //             : query
        //     )
        // )

        setSelectedQuery(current =>
            current?._id === id
                ? { ...current, status }
                : current
        )
    }

    const deleteQuery = (id: string) => {
        // setQueryList(prev => prev.filter(query => query.id !== id))
        setSelectedQuery(null)
    }

    const columns = useMemo<DataTableColumn<IContactQuery>[]>(() => [

        {
            key: 'name',
            title: 'Customer',
        },
        {
            key: 'email',
            title: 'Email',
        },
        {
            key: 'phone',
            title: 'Contact',
        },
        {
            key: 'subject',
            title: 'Subject',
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
                <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${product.status === 'new'
                    ? 'bg-emerald-50 text-emerald-700'
                    : product.status === 'in-progress'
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
            render: (query) => (

                <div className="flex items-center justify-end gap-2">
                    <button
                        onClick={() => setSelectedQuery(query)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                        title="View Query"
                    >
                        <Eye size={15} />
                    </button>

                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50">
                                <MoreHorizontal size={16} />
                            </button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" className="w-44 rounded-xl">

                            <DropdownMenuItem onSelect={() => updateStatus(query._id, 'in-progress')}>
                                <Clock3 size={14} className="mr-2" />
                                Mark In Progress
                            </DropdownMenuItem>

                            <DropdownMenuItem onSelect={() => updateStatus(query._id, 'resolved')}>
                                <CheckCircle2 size={14} className="mr-2" />
                                Mark Resolved
                            </DropdownMenuItem>

                            <DropdownMenuItem onSelect={() => deleteQuery(query._id)} className="text-red-600 focus:text-red-600">
                                <Trash2 size={14} className="mr-2" />
                                Delete Query
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ),
        },
    ], [])

    return (
        <div className="space-y-6 pb-10">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                        Contact Queries
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage customer enquiries and keep track of conversations.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-500">
                        <CalendarDays size={15} />
                        All Time
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    { title: 'Total Queries', value: counts.total, icon: MessageSquare, color: 'bg-blue-50 text-blue-600' },
                    { title: 'New Queries', value: counts.new, icon: Inbox, color: 'bg-violet-50 text-violet-600' },
                    { title: 'In Progress', value: counts.progress, icon: Clock3, color: 'bg-amber-50 text-amber-600' },
                    { title: 'Resolved', value: counts.resolved, icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600' },
                ].map((item) => {
                    const Icon = item.icon

                    return (
                        <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">{item.title}</p>
                                    <h2 className="mt-2 text-2xl font-bold text-slate-900">{item.value}</h2>
                                </div>
                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                                    <Icon size={21} />
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Queries Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                {/* Toolbar */}
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">All Enquiries</h2>
                        <p className="mt-1 text-xs text-slate-500">
                            View and manage all customer messages.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search queries..."
                                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-xs outline-none transition focus:border-primary sm:w-64"
                            />
                        </div>

                        <select
                            value={statusFilter}
                            onChange={e => setStatusFilter(e.target.value)}
                            className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 outline-none focus:border-primary"
                        >
                            <option value="all">All Status</option>
                            <option value="new">New</option>
                            <option value="in-progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                        </select>
                    </div>
                </div>

                {/* Table */}

                <DataTable
                    columns={columns}
                    data={queryList}
                    loading={isLoading}
                    pageSize={pagination?.limit}
                    search={search}
                    onSearchChange={setSearch}
                    searchPlaceholder="Search Query..."
                    getRowId={(product) => product._id}
                    emptyMessage="No Contact found."
                />


            </div>

            {/* Query Details Dialog */}
            {selectedQuery && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedQuery(null)}
                >
                    <div
                        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">Query Details</h2>
                                <p className="mt-1 text-xs text-slate-400">{selectedQuery._id}</p>
                            </div>
                            <button
                                onClick={() => setSelectedQuery(null)}
                                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="space-y-5 p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                                    {selectedQuery.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900">{selectedQuery.name}</h3>
                                    <p className="mt-1 text-xs text-slate-500">{formatDate(selectedQuery.createdAt)}</p>
                                </div>
                                <span className={`ml-auto rounded-full border px-3 py-1 text-[10px] font-semibold capitalize ${statusStyles[selectedQuery.status]}`}>
                                    {selectedQuery.status.replace('-', ' ')}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <a href={`mailto:${selectedQuery.email}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 hover:bg-slate-50">
                                    <Mail size={17} className="text-slate-400" />
                                    <div className="min-w-0">
                                        <p className="text-[10px] text-slate-400">Email Address</p>
                                        <p className="truncate text-xs font-semibold text-slate-700">{selectedQuery.email}</p>
                                    </div>
                                </a>

                                <a href={`tel:${selectedQuery.phone}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 hover:bg-slate-50">
                                    <Phone size={17} className="text-slate-400" />
                                    <div>
                                        <p className="text-[10px] text-slate-400">Phone Number</p>
                                        <p className="text-xs font-semibold text-slate-700">{selectedQuery.phone}</p>
                                    </div>
                                </a>
                            </div>

                            <div>
                                <p className="text-xs font-semibold text-slate-400">SUBJECT</p>
                                <p className="mt-2 text-sm font-bold text-slate-800">{selectedQuery.subject}</p>
                            </div>

                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                <p className="text-xs font-semibold text-slate-400">CUSTOMER MESSAGE</p>
                                <p className="mt-3 text-sm leading-7 text-slate-600">{selectedQuery.message}</p>
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-semibold text-slate-500">
                                    Update Query Status
                                </label>

                                <select
                                    value={selectedQuery.status}
                                    onChange={e => updateStatus(selectedQuery._id, e.target.value as ContactStatus)}
                                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-primary"
                                >
                                    <option value="new">New</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="resolved">Resolved</option>
                                    <option value="closed">Closed</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 bg-slate-50 px-6 py-4">
                            <button
                                onClick={() => setSelectedQuery(null)}
                                className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                            >
                                Close
                            </button>

                            <a
                                href={`mailto:${selectedQuery.email}?subject=${encodeURIComponent(`Re: ${selectedQuery.subject}`)}`}
                                className="flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-xs font-semibold text-white hover:opacity-90"
                            >
                                <Reply size={15} />
                                Reply via Email
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ContactQueriesPage
