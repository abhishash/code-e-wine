
"use client";
// import type { Metadata, Viewport } from 'next'
import { useMemo, useState } from 'react'
import {
    Activity, Bell, ChevronRight, CircleHelp, FileText, LayoutDashboard, LifeBuoy, Menu,
    MoreHorizontal, Search, Settings, ShoppingBag, Users, X, UserRoundGroup, UserStar,
    SlidersHorizontal,
    User2,
    ShieldCheck,
    Palette,
    CreditCard,
    Mail,
    Server,
} from 'lucide-react'
import Link from 'next/link'
import { NavButton, transactions } from '@/components/admin-panel'
import { usePathname } from 'next/navigation';
import SettingsMenu from '@/components/settings-menu';

export const navItems = [
    { label: 'Overview', link: "/admin", icon: LayoutDashboard },
    { label: 'Analytics', link: "/admin/analytics", icon: Activity },
    { label: 'Visitors', link: "/admin/visitors", icon: UserRoundGroup, count: '2.4k' },
    { label: 'Contact', link: "/admin/contact-query", icon: Users },
    { label: 'Reviews', link: "/admin/reviews", icon: UserStar },
    { label: 'Products', link: "/admin/products", icon: ShoppingBag },
    { label: 'Orders', link: "/admin/orders", icon: FileText, count: '12' },
]

const settingsMenus = [
    {
        label: "General Settings",
        icon: SlidersHorizontal,
        link: "/admin/setting/general",
    },
    {
        label: "Profile Settings",
        icon: User2,
        link: "/admin/setting/profile",
    },
    {
        label: "Account & Security",
        icon: ShieldCheck,
        link: "/admin/setting/security",
    },
    {
        label: "Notifications",
        icon: Bell,
        link: "/admin/setting/notifications",
    },
    {
        label: "Appearance",
        icon: Palette,
        link: "/admin/setting/appearance",
    },
    {
        label: "Payment Settings",
        icon: CreditCard,
        link: "/admin/setting/payment",
    },
    {
        label: "Email Configuration",
        icon: Mail,
        link: "/admin/setting/email",
    },
    {
        label: "System Settings",
        icon: Server,
        link: "/admin/setting/system",
    },
];

// export const metadata: Metadata = {
//     title: 'Northstar Admin | Overview',
//     description: 'Monitor revenue, customers, orders, and store performance from your Northstar admin dashboard.',
//     generator: 'v0.app',
//     icons: {
//         icon: [
//             {
//                 url: '/icon-light-32x32.png',
//                 media: '(prefers-color-scheme: light)',
//             },
//             {
//                 url: '/icon-dark-32x32.png',
//                 media: '(prefers-color-scheme: dark)',
//             },
//             {
//                 url: '/icon.svg',
//                 type: 'image/svg+xml',
//             },
//         ],
//         apple: '/apple-icon.png',
//     },
// }


export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    const [active, setActive] = useState('Overview')
    const [mobileOpen, setMobileOpen] = useState(false)
    const [notice, setNotice] = useState('')
    const pathName = usePathname();

    function notify(message: string) {
        setNotice(message)
        window.setTimeout(() => setNotice(''), 2800)
    }

    return (
        <main className="min-h-screen bg-[#f8f9fc] text-slate-900">
            {/* Mobile overlay */}
            {mobileOpen && (
                <button
                    aria-label="Close navigation"
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
                />
            )}

            {/* Sidebar */}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[260px] flex-col border-r border-slate-100 bg-white transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {/* Logo */}
                <div className="shrink-0 border-b border-slate-100 p-5">
                    <div className="flex items-center gap-3 px-2">
                        <Link className="brand" href="/" aria-label="Home">
                            <span className="brand-mark" aria-hidden="true">
                                <i />
                                <i />
                                <i />
                                <i />
                            </span>
                            <span className="brand-name">
                                codee<span>wine</span>
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Scrollable Navigation */}
                <div className="flex-1 overflow-y-auto px-5 py-5 sidebar-scroll">
                    <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.15em] text-slate-400">
                        WORKSPACE
                    </p>

                    <nav className="space-y-1">
                        {navItems.map((item) => (
                            <NavButton
                                key={item.label}
                                {...item}
                                active={
                                    item.link === "/admin"
                                        ? pathName === "/admin"
                                        : pathName.startsWith(item.link)
                                }
                            />
                        ))}
                    </nav>

                    <SettingsMenu pathname={pathName} />
                </div>

                {/* Fixed Bottom Profile */}
                <div className="shrink-0 border-t border-slate-100 bg-white p-5">
                    <button className="flex w-full items-center gap-3 text-left">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                            AS
                        </span>

                        <span className="min-w-0 flex-1">
                            <strong className="block text-sm">Alex Morgan</strong>
                            <small className="block truncate text-xs text-slate-400">
                                alex@northstar.co
                            </small>
                        </span>

                        <MoreHorizontal size={19} className="text-slate-400" />
                    </button>
                </div>
            </aside>

            {/* Main area */}
            <section className="min-h-screen lg:ml-[260px]">
                {/* Header */}
                <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur-md md:px-8">
                    <div className="flex items-center gap-3 text-sm">
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
                        >
                            <Menu size={20} />
                        </button>
                        <span className="text-slate-400">Workspace</span>
                        <ChevronRight size={15} className="text-slate-300" />
                        <strong>{active}</strong>
                    </div>

                    <div className="flex items-center gap-2 md:gap-4">
                        <button
                            aria-label="Search transactions"
                            onClick={() => document.getElementById('transaction-search')?.focus()}
                            className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100"
                        >
                            <Search size={19} />
                        </button>

                        <button
                            aria-label="Notifications"
                            onClick={() => notify('You’re all caught up!')}
                            className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100"
                        >
                            <Bell size={19} />
                            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-primary" />
                        </button>

                        <span className="hidden h-7 w-px bg-slate-200 md:block" />

                        <button
                            onClick={() => setActive('Help center')}
                            className="hidden items-center gap-2 text-sm text-slate-500 hover:text-slate-900 sm:flex"
                        >
                            <CircleHelp size={17} /> Help
                        </button>

                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 font-semibold text-orange-700">A</span>
                    </div>
                </header>
                <div className="mx-auto max-w-[1600px] p-5 md:p-8">
                    {children}
                </div>
            </section>
            {/* Toast notification */}
            {notice && (
                <div
                    role="status"
                    className="fixed bottom-5 right-5 z-[60] flex max-w-[calc(100%-40px)] items-center gap-3 rounded-xl bg-slate-950 px-5 py-4 text-sm text-white shadow-2xl"
                >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs">✓</span>
                    {notice}
                    <button onClick={() => setNotice('')} aria-label="Dismiss notification">
                        <X size={16} />
                    </button>
                </div>
            )}
        </main>

    )
}
