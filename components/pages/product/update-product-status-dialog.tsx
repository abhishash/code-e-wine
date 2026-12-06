
'use client'

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'

import {
    Archive,
    Globe,
    Loader2,
    AlertTriangle,
} from 'lucide-react'

interface UpdateProductStatusDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    productName: string
    currentStatus: string
    loading?: boolean
    onConfirm: () => void
}

export default function UpdateProductStatusDialog({
    open,
    onOpenChange,
    productName,
    currentStatus,
    loading = false,
    onConfirm,
}: UpdateProductStatusDialogProps) {
    const isPublished = currentStatus === 'published'
    const nextStatus = isPublished ? 'draft' : 'published'

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className="max-w-[420px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl">

                <div className="px-6 pb-5 pt-7">
                    <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border ${isPublished
                            ? 'border-amber-100 bg-amber-50'
                            : 'border-emerald-100 bg-emerald-50'
                        }`}>
                        {isPublished ? (
                            <Archive className="h-6 w-6 text-amber-600" />
                        ) : (
                            <Globe className="h-6 w-6 text-emerald-600" />
                        )}
                    </div>

                    <AlertDialogHeader className="space-y-2 text-left">
                        <AlertDialogTitle className="text-xl font-bold tracking-tight text-slate-900">
                            {isPublished ? 'Unpublish Product?' : 'Publish Product?'}
                        </AlertDialogTitle>

                        <AlertDialogDescription className="text-sm leading-6 text-slate-500">
                            {isPublished
                                ? 'Are you sure you want to unpublish this product? It will no longer be visible to customers.'
                                : 'Are you sure you want to publish this product? It will become visible to customers.'
                            }
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            Selected product
                        </p>

                        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                            {productName || 'Untitled product'}
                        </p>

                        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                            <span className="text-xs text-slate-500">
                                New status
                            </span>

                            <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase ${nextStatus === 'published'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-amber-50 text-amber-700'
                                }`}>
                                {nextStatus}
                            </span>
                        </div>
                    </div>

                    <div className="mt-4 flex items-start gap-2">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />

                        <p className="text-xs leading-5 text-slate-500">
                            {isPublished
                                ? 'You can publish this product again whenever you want.'
                                : 'Make sure your product information and images are ready before publishing.'
                            }
                        </p>
                    </div>
                </div>

                <AlertDialogFooter className="flex flex-row items-center justify-end gap-2 border-t mb-1 border-slate-100 bg-slate-50/80 px-6 py-4">
                    <AlertDialogCancel
                        disabled={loading}
                        className="mt-0 h-10 rounded-xl border-slate-200 bg-white px-5 text-xs font-semibold text-slate-600 shadow-sm"
                    >
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        disabled={loading}
                        onClick={(event) => {
                            event.preventDefault()
                            onConfirm()
                        }}
                        className={`h-10 rounded-xl px-5 text-xs font-semibold text-white shadow-sm ${isPublished
                                ? 'bg-amber-600 hover:bg-amber-700'
                                : 'bg-emerald-600 hover:bg-emerald-700'
                            }`}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Updating...
                            </>
                        ) : (
                            isPublished ? 'Unpublish Product' : 'Publish Product'
                        )}
                    </AlertDialogAction>
                </AlertDialogFooter>

            </AlertDialogContent>
        </AlertDialog>
    )
}
