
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

import { AlertTriangle, Loader2, Trash2, X } from 'lucide-react'

interface DeleteProductDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    productName: string
    loading?: boolean
    onConfirm: () => void
}

export default function DeleteProductDialog({
    open,
    onOpenChange,
    productName,
    loading = false,
    onConfirm,
}: DeleteProductDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className="max-w-[420px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl">

                {/* Header */}
                <div className="relative px-6 pb-5 pt-7">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-100 bg-red-50">
                        <Trash2 className="h-6 w-6 text-red-600" />
                    </div>

                    <AlertDialogHeader className="space-y-2 text-left">
                        <AlertDialogTitle className="text-xl font-bold tracking-tight text-slate-900">
                            Delete this product?
                        </AlertDialogTitle>

                        <AlertDialogDescription className="text-sm leading-6 text-slate-500">
                            Are you sure you want to permanently delete this product?
                            This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    {/* Product Information */}
                    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm">
                                <AlertTriangle className="h-4 w-4" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                    Selected product
                                </p>

                                <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                                    {productName || 'Untitled product'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Warning */}
                    <div className="mt-4 flex items-start gap-2">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500" />

                        <p className="text-xs leading-5 text-slate-500">
                            The product and its associated uploaded images will be removed permanently.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <AlertDialogFooter className="flex flex-row items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/80 mb-1 px-6 py-4">

                    <AlertDialogCancel
                        disabled={loading}
                        className="mt-0 h-10 cursor-pointer disabled:cursor-not-allowed rounded-xl border-slate-200 bg-white px-5 text-xs font-semibold text-slate-600 shadow-sm hover:bg-slate-100"
                    >
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        disabled={loading}
                        onClick={(event) => {
                            event.preventDefault()
                            onConfirm()
                        }}
                        className="h-10 rounded-xl cursor-pointer disabled:cursor-not-allowed bg-red-600 px-5 text-xs font-semibold text-white shadow-sm hover:bg-red-700 focus-visible:ring-red-500"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete product
                            </>
                        )}
                    </AlertDialogAction>
                </AlertDialogFooter>

            </AlertDialogContent>
        </AlertDialog>
    )
}
