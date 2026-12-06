"use client";

import { useDeleteVisitorMutation, useGetVisitorsQuery, useGetVisitorStatsQuery } from '@/lib/redux/features/visitorsApi';
import {
    Users,
    UserRoundCheck,
    Eye,
    Clock3,
    TrendingUp,
    TrendingDown,
    Monitor,
    Smartphone,
    Tablet,
    Globe,
    Download,
    CalendarDays,
} from 'lucide-react'
import VisitorRecentlyView from './visitor-recently-view';
import DeviceChart from './device-chart';

const stats = [
    {
        title: 'Total Visitors',
        value: '24,589',
        change: '+12.8%',
        positive: true,
        icon: Users,
        color: 'bg-blue-50 text-blue-600',
    },
    {
        title: 'Unique Visitors',
        value: '18,245',
        change: '+8.4%',
        positive: true,
        icon: UserRoundCheck,
        color: 'bg-violet-50 text-violet-600',
    },
    {
        title: 'Page Views',
        value: '56,892',
        change: '+18.2%',
        positive: true,
        icon: Eye,
        color: 'bg-emerald-50 text-emerald-600',
    },
    {
        title: 'Avg. Session',
        value: '03m 42s',
        change: '-2.4%',
        positive: false,
        icon: Clock3,
        color: 'bg-amber-50 text-amber-600',
    },
]

const trafficData = [
    { day: 'Mon', visitors: 45, views: 65 },
    { day: 'Tue', visitors: 62, views: 78 },
    { day: 'Wed', visitors: 52, views: 70 },
    { day: 'Thu', visitors: 78, views: 88 },
    { day: 'Fri', visitors: 65, views: 80 },
    { day: 'Sat', visitors: 90, views: 100 },
    { day: 'Sun', visitors: 72, views: 85 },
]




const sources = [
    { name: 'Direct Traffic', visitors: '8,245', percentage: 42, color: 'bg-blue-500' },
    { name: 'Google Search', visitors: '6,128', percentage: 31, color: 'bg-emerald-500' },
    { name: 'Social Media', visitors: '3,687', percentage: 19, color: 'bg-violet-500' },
    { name: 'Referral', visitors: '1,229', percentage: 8, color: 'bg-amber-500' },
]

const topPages = [
    { page: '/', title: 'Homepage', views: '12,845', percentage: 85 },
    { page: '/products', title: 'All Products', views: '9,432', percentage: 65 },
    { page: '/products/featured', title: 'Featured Products', views: '6,128', percentage: 48 },
    { page: '/about', title: 'About Us', views: '3,845', percentage: 32 },
    { page: '/contact', title: 'Contact Us', views: '2,156', percentage: 20 },
]


const Visitor = () => {

    const {
        data: statsResponse,
        isLoading: statsLoading,
    } = useGetVisitorStatsQuery();

    const [deleteVisitor, { isLoading: isDeleting }] =
        useDeleteVisitorMutation();

    // const visitors = visitorResponse?.data || [];
    const statsData = statsResponse?.data;
    const visitors = statsData?.recentVisitors || [];


    return (
        <div className="min-h-screen space-y-6 pb-10">

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                        Website Visitors
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Monitor your website traffic and understand your audience.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50">
                        <CalendarDays size={16} />
                        Last 7 Days
                    </button>

                    <button className="flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white shadow-sm hover:opacity-90">
                        <Download size={16} />
                        Export Report
                    </button>
                </div>
            </div>            

            {/* Traffic Chart */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">Traffic Overview</h2>
                            <p className="mt-1 text-xs text-slate-500">Visitors and page views over time</p>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                            <span className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                                Visitors
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                                Page Views
                            </span>
                        </div>
                    </div>

                    <div className="mt-8 flex h-64 items-end justify-between gap-3 border-b border-l border-slate-100 px-3 pb-2 pt-4">
                        {trafficData.map((item) => (
                            <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                                <div className="flex h-full w-full items-end justify-center gap-1.5">
                                    <div
                                        title={`${item.visitors} visitors`}
                                        style={{ height: `${item.visitors}%` }}
                                        className="w-full max-w-5 rounded-t-md bg-primary transition-all hover:opacity-75"
                                    />
                                    <div
                                        title={`${item.views} page views`}
                                        style={{ height: `${item.views}%` }}
                                        className="w-full max-w-5 rounded-t-md bg-violet-400 transition-all hover:opacity-75"
                                    />
                                </div>
                                <span className="text-[11px] font-medium text-slate-400">{item.day}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Devices */}
                <DeviceChart visitors={visitors} />
            </div>

            {/* Sources and Top Pages */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                {/* Traffic Sources */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">Traffic Sources</h2>
                        <p className="mt-1 text-xs text-slate-500">Where your visitors come from</p>
                    </div>

                    <div className="mt-6 space-y-5">
                        {sources.map((source) => (
                            <div key={source.name}>
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-sm font-medium text-slate-600">{source.name}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-slate-400">{source.visitors}</span>
                                        <span className="w-10 text-right text-xs font-bold text-slate-800">{source.percentage}%</span>
                                    </div>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                    <div className={`h-full rounded-full ${source.color}`} style={{ width: `${source.percentage}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Pages */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">Top Pages</h2>
                        <p className="mt-1 text-xs text-slate-500">Most visited pages on your website</p>
                    </div>

                    <div className="mt-5 space-y-4">
                        {topPages.map((page) => (
                            <div key={page.page} className="flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
                                    <Globe size={16} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-semibold text-slate-800">{page.title}</p>
                                            <p className="mt-0.5 truncate text-[10px] text-slate-400">{page.page}</p>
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

            {/* Recent Visitors */}
            <VisitorRecentlyView />
        </div>
    )
}

export default Visitor
