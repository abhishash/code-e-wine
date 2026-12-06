
'use client'

import { useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpRight, ChevronDown,
  ChevronLeft, ChevronRight, CreditCard, Download,
  Ellipsis, FileText, LayoutDashboard, LifeBuoy, Menu,
  MoreHorizontal, Search, Settings, ShoppingBag, Sparkles, Users
} from 'lucide-react'
import Link from 'next/link'



export const transactions = [
  { initials: 'JW', name: 'Jordan Wells', email: 'jordan.wells@email.com', product: 'Studio plan', date: 'Nov 16, 2026', amount: '$249.00', status: 'Completed', tone: 'bg-violet-100 text-violet-700' },
  { initials: 'MC', name: 'Maya Chen', email: 'maya.chen@email.com', product: 'Pro plan', date: 'Nov 16, 2026', amount: '$89.00', status: 'Completed', tone: 'bg-orange-100 text-orange-700' },
  { initials: 'OS', name: 'Oliver Smith', email: 'oliver.smith@email.com', product: 'Team plan', date: 'Nov 15, 2026', amount: '$399.00', status: 'Pending', tone: 'bg-emerald-100 text-emerald-700' },
  { initials: 'AR', name: 'Ava Robinson', email: 'ava.robinson@email.com', product: 'Pro plan', date: 'Nov 15, 2026', amount: '$89.00', status: 'Completed', tone: 'bg-blue-100 text-blue-700' },
  { initials: 'EB', name: 'Ethan Brooks', email: 'ethan.brooks@email.com', product: 'Studio plan', date: 'Nov 14, 2026', amount: '$249.00', status: 'Refunded', tone: 'bg-pink-100 text-pink-700' },
]

const bars = [32, 44, 37, 59, 43, 67, 51, 44, 72, 58, 48, 82, 63, 56, 73, 49, 68, 87, 60, 73, 54, 79, 66, 92, 70, 61, 82, 67, 96, 76, 69, 88, 74, 100]

type NavButtonProps = {
  label: string
  icon: React.ElementType
  count?: string
  link: string;
  active: boolean
}

export function NavButton({ label, link: url, icon: Icon, count, active }: NavButtonProps) {
  return (
    <Link
      href={url}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${active
        ? 'bg-primary/5! font-semibold text-primary!'
        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
        }`}
    >
      <Icon size={18} strokeWidth={1.8} />
      <span>{label}</span>
      {count && (
        <span className="ml-auto rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
          {count}
        </span>
      )}
    </Link>
  )
}

function StatCard({
  title,
  value,
  cents,
  percentage,
  positive,
  icon: Icon,
  iconColor,
  lineColor,
}: {
  title: string
  value: string
  cents?: string
  percentage: string
  positive: boolean
  icon: React.ElementType
  iconColor: string
  lineColor: string
}) {
  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{title}</span>
        <span className={`rounded-xl p-2.5 ${iconColor}`}>
          <Icon size={18} />
        </span>
      </div>

      <div className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
        {value}
        {cents && <span className="text-xl text-slate-400">{cents}</span>}
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div className="flex items-center gap-1.5 text-xs">
          <span className={`flex items-center font-semibold ${positive ? 'text-emerald-600' : 'text-red-500'}`}>
            {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {percentage}
          </span>
          <span className="text-slate-400">vs. previous period</span>
        </div>

        <svg viewBox="0 0 100 35" className={`h-9 w-20 ${lineColor}`} fill="none">
          <path
            d="M1 28 C12 26 14 16 25 21 S41 25 49 16 64 20 70 11 84 18 99 2"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </article>
  )
}

export function AdminPanel() {
  const [active, setActive] = useState('Overview')
  const [period, setPeriod] = useState('Last 7 days')
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')

  const filteredTransactions = useMemo(
    () =>
      transactions.filter((item) =>
        `${item.name} ${item.email} ${item.product}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [search]
  )

  function notify(message: string) {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2800)
  }

  const sources = [
    { name: 'Organic search', count: '1,204', percent: '42.4%', width: '82%', icon: 'G', color: 'bg-blue-50 text-blue-600' },
    { name: 'Social media', count: '846', percent: '29.8%', width: '61%', icon: '◉', color: 'bg-pink-50 text-pink-600' },
    { name: 'Direct', count: '512', percent: '18.0%', width: '38%', icon: '↗', color: 'bg-amber-50 text-amber-600' },
    { name: 'Referral', count: '278', percent: '9.8%', width: '22%', icon: '⌁', color: 'bg-emerald-50 text-emerald-600' },
  ]

  return (

    active === 'Overview' ? (
      <>
        {/* Page heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
          <div>
            <p className="mb-2 text-[11px] font-bold tracking-[0.15em] text-primary">
              MONDAY, NOVEMBER 16, 2026
            </p>
            <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight md:text-3xl">
              Good morning, Alex
              <Sparkles size={20} className="text-amber-500" />
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Here's what's happening with your store today.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setPeriod(period === 'Last 7 days' ? 'Last 30 days' : 'Last 7 days')}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium shadow-sm hover:bg-slate-50"
            >
              <span className="text-slate-400">▦</span>
              {period}
              <ChevronDown size={15} />
            </button>

            <button
              onClick={() => notify('Your report is being prepared.')}
              className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary cursor-pointer"
            >
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total revenue" value="$48,294" cents=".00" percentage="12.8%" positive icon={CreditCard} iconColor="bg-violet-50 text-primary" lineColor="text-primary" />
          <StatCard title="Active customers" value="2,420" percentage="8.2%" positive icon={Users} iconColor="bg-blue-50 text-blue-600" lineColor="text-blue-500" />
          <StatCard title="Orders" value="1,284" percentage="4.6%" positive icon={ShoppingBag} iconColor="bg-orange-50 text-orange-600" lineColor="text-orange-500" />
          <StatCard title="Avg. order value" value="$126" cents=".50" percentage="2.4%" positive={false} icon={Activity} iconColor="bg-emerald-50 text-emerald-600" lineColor="text-emerald-500" />
        </div>

        {/* Charts */}
        <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-[1.65fr_1fr]">

          {/* Revenue chart */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-bold">Revenue overview</h2>
                <p className="mt-1 text-xs text-slate-400">Track your revenue performance over time</p>
              </div>
              <button
                aria-label="Revenue options"
                onClick={() => notify('Revenue chart options')}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <Ellipsis size={20} />
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-2 text-xs text-slate-500">
                <i className="h-2.5 w-2.5 rounded-full bg-primary" /> Revenue
              </span>
              <span className="flex items-center gap-2 text-xs text-slate-500">
                <i className="h-2.5 w-2.5 rounded-full bg-violet-200" /> Previous period
              </span>
              <div className="ml-auto text-right">
                <strong className="text-lg">$48,294</strong>
                <span className="ml-2 text-xs font-semibold text-emerald-600">+12.8%</span>
              </div>
            </div>

            <div className="mt-7 flex h-[245px] gap-3">
              <div className="flex flex-col justify-between pb-7 text-[10px] text-slate-400">
                <span>$15k</span>
                <span>$10k</span>
                <span>$5k</span>
                <span>$0</span>
              </div>

              <div className="relative flex flex-1 flex-col">
                <div className="absolute inset-0 mb-7 flex flex-col justify-between">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="border-t border-dashed border-slate-100" />
                  ))}
                </div>

                <div className="relative flex min-h-0 flex-1 items-end justify-between gap-[2px]">
                  {bars.map((height, index) => (
                    <div key={index} className="flex h-full flex-1 items-end gap-[2px]">
                      <div
                        title={`Revenue: ${height}%`}
                        className="w-1/2 rounded-t-[3px] bg-primary transition-all hover:bg-primary/85"
                        style={{ height: `${height}%` }}
                      />
                      <div
                        className="w-1/2 rounded-t-[3px] bg-violet-100"
                        style={{ height: `${Math.max(12, height * (index % 3 === 0 ? 0.64 : 0.75))}%` }}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex justify-between pt-3 text-[10px] text-slate-400">
                  {['Nov 10', 'Nov 11', 'Nov 12', 'Nov 13', 'Nov 14', 'Nov 15', 'Nov 16'].map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Traffic sources */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-bold">Top sources</h2>
                <p className="mt-1 text-xs text-slate-400">Where your customers find you</p>
              </div>
              <button
                aria-label="Traffic source options"
                onClick={() => notify('Traffic source options')}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <Ellipsis size={20} />
              </button>
            </div>

            <div className="mb-7 mt-7">
              <strong className="text-3xl font-bold">2,840</strong>
              <p className="mt-1 text-xs text-slate-400">visitors this week</p>
            </div>

            <div className="space-y-6">
              {sources.map((source) => (
                <div key={source.name}>
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`flex h-7 w-7 items-center justify-center rounded-lg font-bold ${source.color}`}>
                        {source.icon}
                      </span>
                      <span className="font-medium text-slate-600">{source.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <strong>{source.count}</strong>
                      <span className="w-10 text-right text-slate-400">{source.percent}</span>
                    </div>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: source.width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActive('Analytics')}
              className="mt-7 flex items-center gap-2 text-xs font-semibold text-primary hover:text-primary/85"
            >
              View all analytics <ArrowUpRight size={14} />
            </button>
          </section>
        </div>

        {/* Transactions */}
        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:p-6">
            <div>
              <h2 className="font-bold">Recent transactions</h2>
              <p className="mt-1 text-xs text-slate-400">You've had 128 transactions this week</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 md:w-52 md:flex-none">
                <Search size={15} className="shrink-0 text-slate-400" />
                <input
                  id="transaction-search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search transactions"
                  className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-slate-400"
                />
              </label>

              <button
                onClick={() => notify('Showing all transaction statuses')}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                All status <ChevronDown size={14} />
              </button>

              <button
                aria-label="Transaction options"
                onClick={() => notify('Transaction options')}
                className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
              >
                <Ellipsis size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-slate-50/70">
                <tr className="text-[10px] font-bold tracking-wider text-slate-400">
                  <th className="px-6 py-4">CUSTOMER</th>
                  <th className="px-4 py-4">PRODUCT</th>
                  <th className="px-4 py-4">DATE</th>
                  <th className="px-4 py-4">AMOUNT</th>
                  <th className="px-4 py-4">STATUS</th>
                  <th className="px-4 py-4" />
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.email} className="transition hover:bg-slate-50/70">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${transaction.tone}`}>
                          {transaction.initials}
                        </span>
                        <span>
                          <strong className="block text-xs">{transaction.name}</strong>
                          <small className="mt-1 block text-[11px] text-slate-400">{transaction.email}</small>
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">{transaction.product}</td>
                    <td className="px-4 py-4 text-xs text-slate-500">{transaction.date}</td>
                    <td className="px-4 py-4 text-xs font-semibold">{transaction.amount}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${transaction.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-700'
                        : transaction.status === 'Pending'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-red-50 text-red-600'
                        }`}>
                        <i className="h-1.5 w-1.5 rounded-full bg-current" />
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        aria-label={`Actions for ${transaction.name}`}
                        onClick={() => notify(`Viewing ${transaction.name}'s transaction`)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredTransactions.length === 0 && (
              <div className="p-10 text-center text-sm text-slate-400">
                No transactions match "{search}".
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-4 text-xs text-slate-500 sm:flex-row md:px-6">
            <span>
              Showing <strong className="text-slate-900">{filteredTransactions.length}</strong> of <strong className="text-slate-900">128</strong> transactions
            </span>

            <div className="flex items-center gap-1">
              <button disabled className="rounded-lg border border-slate-200 p-2 text-slate-300">
                <ChevronLeft size={15} />
              </button>
              <button className="rounded-lg bg-primary px-3 py-2 font-semibold text-white">1</button>
              {[2, 3].map((page) => (
                <button
                  key={page}
                  onClick={() => notify(`Page ${page} of transactions`)}
                  className="rounded-lg px-3 py-2 hover:bg-slate-100"
                >
                  {page}
                </button>
              ))}
              <span className="px-2">...</span>
              <button
                onClick={() => notify('Page 13 of transactions')}
                className="rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                13
              </button>
              <button
                onClick={() => notify('Next page of transactions')}
                className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col justify-between gap-3 py-7 text-xs text-slate-400 sm:flex-row">
          <span>© 2026 Northstar Inc.</span>
          <div className="flex gap-5">
            <a href="#privacy" className="hover:text-slate-700">Privacy</a>
            <a href="#terms" className="hover:text-slate-700">Terms</a>
            <a href="#support" className="hover:text-slate-700">Support</a>
          </div>
        </footer>
      </>
    ) : (
      <div className="flex min-h-[65vh] flex-col items-center justify-center text-center">
        <span className="mb-5 rounded-2xl bg-violet-50 p-4 text-primary">
          <LayoutDashboard size={28} />
        </span>
        <p className="text-[10px] font-bold tracking-[0.15em] text-primary">NORTHSTAR WORKSPACE</p>
        <h1 className="mt-3 text-3xl font-bold">{active}</h1>
        <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
          Your {active.toLowerCase()} workspace is ready. Select Overview to return to your dashboard.
        </p>
        <button
          onClick={() => setActive('Overview')}
          className="mt-6 flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/85"
        >
          <ChevronLeft size={16} /> Back to overview
        </button>
      </div>
    )

  )
}
