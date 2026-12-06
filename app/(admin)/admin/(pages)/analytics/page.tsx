
'use client'

import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    CalendarDays,
    ChevronDown,
    Clock3,
    Download,
    Eye,
    Globe2,
    Monitor,
    MousePointerClick,
    Smartphone,
    Tablet,
    TrendingUp,
    Users,
    UserRoundCheck,
} from 'lucide-react'

const stats = [
    {
        title: 'Total Visitors',
        value: '28,459',
        change: '+18.6%',
        positive: true,
        icon: Users,
        description: 'Compared to last month',
        color: 'bg-blue-50 text-blue-600',
    },
    {
        title: 'Page Views',
        value: '86,245',
        change: '+12.4%',
        positive: true,
        icon: Eye,
        description: 'Compared to last month',
        color: 'bg-violet-50 text-violet-600',
    },
    {
        title: 'Bounce Rate',
        value: '32.45%',
        change: '-4.2%',
        positive: true,
        icon: MousePointerClick,
        description: 'Compared to last month',
        color: 'bg-amber-50 text-amber-600',
    },
    {
        title: 'Avg. Session Duration',
        value: '04m 32s',
        change: '+8.2%',
        positive: true,
        icon: Clock3,
        description: 'Compared to last month',
        color: 'bg-emerald-50 text-emerald-600',
    },
]

const chartData = [
    { day: '01', visitors: 38, previous: 25 },
    { day: '03', visitors: 55, previous: 32 },
    { day: '05', visitors: 42, previous: 28 },
    { day: '07', visitors: 72, previous: 45 },
    { day: '09', visitors: 60, previous: 36 },
    { day: '11', visitors: 88, previous: 55 },
    { day: '13', visitors: 66, previous: 42 },
    { day: '15', visitors: 78, previous: 48 },
    { day: '17', visitors: 52, previous: 34 },
    { day: '19', visitors: 94, previous: 62 },
    { day: '21', visitors: 76, previous: 50 },
    { day: '23', visitors: 86, previous: 58 },
]

const devices = [
    { name: 'Desktop', percentage: 48, count: '13,660', icon: Monitor, color: 'bg-blue-500' },
    { name: 'Mobile', percentage: 42, count: '11,952', icon: Smartphone, color: 'bg-violet-500' },
    { name: 'Tablet', percentage: 10, count: '2,847', icon: Tablet, color: 'bg-amber-500' },
]

const trafficSources = [
    { name: 'Direct Traffic', value: '11,384', percentage: 40, color: 'bg-blue-500' },
    { name: 'Organic Search', value: '8,823', percentage: 31, color: 'bg-emerald-500' },
    { name: 'Social Media', value: '5,692', percentage: 20, color: 'bg-violet-500' },
    { name: 'Referral', value: '2,560', percentage: 9, color: 'bg-amber-500' },
]

const topPages = [
    { name: 'Homepage', path: '/', views: '18,452', percentage: 90 },
    { name: 'All Products', path: '/products', views: '14,285', percentage: 75 },
    { name: 'Product Details', path: '/products/details', views: '9,845', percentage: 58 },
    { name: 'About Us', path: '/about', views: '6,241', percentage: 38 },
    { name: 'Contact Us', path: '/contact', views: '3,825', percentage: 25 },
]

const locations = [
    { country: 'India', visitors: '18,452', percentage: 65 },
    { country: 'United States', visitors: '4,268', percentage: 15 },
    { country: 'United Kingdom', visitors: '2,845', percentage: 10 },
    { country: 'Canada', visitors: '1,707', percentage: 6 },
    { country: 'Other', visitors: '1,187', percentage: 4 },
]

const AnalyticsPage = () => {
    return (
        <div className="space-y-6 pb-10">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                    <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <BarChart3 size={21} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                                Website Analytics
                            </h1>
                            <p className="mt-0.5 text-sm text-slate-500">
                                Track your website performance and audience insights.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50">
                        <CalendarDays size={16} />
                        Last 30 Days
                        <ChevronDown size={14} />
                    </button>

                    <button className="flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white shadow-sm hover:opacity-90">
                        <Download size={16} />
                        Export
                    </button>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon

                    return (
                        <div key={stat.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                                        {stat.value}
                                    </h2>
                                </div>

                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}>
                                    <Icon size={21} />
                                </div>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-2">
                                <span className={`flex items-center gap-1 text-xs font-semibold ${stat.positive ? 'text-emerald-600' : 'text-red-500'}`}>
                                    {stat.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    {stat.change}
                                </span>
                                <span className="text-xs text-slate-400">{stat.description}</span>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Main Traffic Chart */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">Traffic Overview</h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Website visitors comparison over the selected period
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                                This month
                            </span>
                            <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                Last month
                            </span>
                        </div>
                    </div>

                    <div className="mt-8 flex h-64 items-end justify-between gap-2 border-b border-l border-slate-100 px-2 pb-2 pt-4 sm:gap-4 sm:px-4">
                        {chartData.map((item) => (
                            <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                                <div className="flex h-full w-full items-end justify-center gap-1">
                                    <div
                                        title={`This month: ${item.visitors}`}
                                        style={{ height: `${item.visitors}%` }}
                                        className="w-full max-w-4 rounded-t-md bg-primary transition-all hover:opacity-70"
                                    />
                                    <div
                                        title={`Last month: ${item.previous}`}
                                        style={{ height: `${item.previous}%` }}
                                        className="w-full max-w-4 rounded-t-md bg-slate-300 transition-all hover:opacity-70"
                                    />
                                </div>
                                <span className="text-[10px] font-medium text-slate-400">{item.day}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-xs text-slate-400">Total visitors this month</p>
                            <p className="mt-1 text-xl font-bold text-slate-900">28,459</p>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                            <TrendingUp size={15} />
                            18.6% growth
                        </div>
                    </div>
                </div>

                {/* Device Analytics */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">Device Analytics</h2>
                        <p className="mt-1 text-xs text-slate-500">Traffic by device category</p>
                    </div>

                    <div className="mt-7 flex justify-center">
                        <div
                            className="relative flex h-40 w-40 items-center justify-center rounded-full"
                            style={{
                                background: 'conic-gradient(#3b82f6 0% 48%, #8b5cf6 48% 90%, #f59e0b 90% 100%)',
                            }}
                        >
                            <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                                <span className="text-2xl font-bold text-slate-900">28.4k</span>
                                <span className="text-[10px] text-slate-400">Total visitors</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-7 space-y-5">
                        {devices.map((device) => {
                            const Icon = device.icon

                            return (
                                <div key={device.name}>
                                    <div className="mb-2 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Icon size={15} className="text-slate-400" />
                                            <span className="text-xs font-medium text-slate-600">{device.name}</span>
                                        </div>
                                        <span className="text-xs font-bold text-slate-800">{device.percentage}%</span>
                                    </div>
                                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                                        <div className={`h-full rounded-full ${device.color}`} style={{ width: `${device.percentage}%` }} />
                                    </div>
                                    <p className="mt-1 text-right text-[10px] text-slate-400">{device.count} visitors</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Sources and Pages */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">Traffic Sources</h2>
                            <p className="mt-1 text-xs text-slate-500">How visitors discover your website</p>
                        </div>
                        <Globe2 className="text-slate-400" size={19} />
                    </div>

                    <div className="mt-7 space-y-5">
                        {trafficSources.map((source) => (
                            <div key={source.name}>
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs font-semibold text-slate-600">{source.name}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-slate-400">{source.value}</span>
                                        <span className="w-9 text-right text-xs font-bold text-slate-800">{source.percentage}%</span>
                                    </div>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                    <div className={`h-full rounded-full ${source.color}`} style={{ width: `${source.percentage}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">Top Performing Pages</h2>
                            <p className="mt-1 text-xs text-slate-500">Most visited pages on your website</p>
                        </div>
                        <Activity className="text-slate-400" size={19} />
                    </div>

                    <div className="mt-6 space-y-5">
                        {topPages.map((page, index) => (
                            <div key={page.path} className="flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-xs font-bold text-slate-500">
                                    {index + 1}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-semibold text-slate-800">{page.name}</p>
                                            <p className="mt-0.5 truncate text-[10px] text-slate-400">{page.path}</p>
                                        </div>
                                        <span className="shrink-0 text-xs font-bold text-slate-700">{page.views}</span>
                                    </div>
                                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-100">
                                        <div className="h-full rounded-full bg-primary" style={{ width: `${page.percentage}%` }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Geographic Analytics */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">Audience Locations</h2>
                            <p className="mt-1 text-xs text-slate-500">Visitors by country</p>
                        </div>
                        <Globe2 size={20} className="text-slate-400" />
                    </div>

                    <div className="mt-6 space-y-5">
                        {locations.map((location, index) => (
                            <div key={location.country} className="flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-xs font-bold text-slate-500">
                                    {index + 1}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-xs font-semibold text-slate-700">{location.country}</span>
                                        <span className="text-xs text-slate-500">{location.visitors}</span>
                                    </div>
                                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                                        <div className="h-full rounded-full bg-primary" style={{ width: `${location.percentage}%` }} />
                                    </div>
                                </div>
                                <span className="w-10 text-right text-xs font-bold text-slate-700">{location.percentage}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Conversion */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">Conversion Overview</h2>
                        <p className="mt-1 text-xs text-slate-500">Visitor engagement summary</p>
                    </div>

                    <div className="mt-6 rounded-xl bg-emerald-50 p-4">
                        <p className="text-xs font-medium text-emerald-700">Conversion Rate</p>
                        <h3 className="mt-2 text-3xl font-bold text-emerald-800">3.82%</h3>
                        <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <ArrowUpRight size={14} />
                            +0.65% vs last month
                        </div>
                    </div>

                    <div className="mt-5 space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-500">Total Visitors</span>
                            <span className="text-sm font-bold text-slate-800">28,459</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-500">Converted Visitors</span>
                            <span className="text-sm font-bold text-slate-800">1,087</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-500">Returning Visitors</span>
                            <span className="text-sm font-bold text-slate-800">8,245</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-5 py-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Analytics dashboard
                </div>
                <p className="text-xs text-slate-400">
                    Data shown is sample UI data. Connect your analytics API for live insights.
                </p>
            </div>

        </div>
    )
}

export default AnalyticsPage
