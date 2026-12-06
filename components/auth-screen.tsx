'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
    ArrowLeft,
    ArrowRight,
    LockKeyhole,
    Mail,
    Sparkles,
    ShieldCheck,
    RefreshCw,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from './ui/toast'

const API_URL =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1'

export function AuthScreen({
    mode,
}: {
    mode: 'login' | 'forgot'
}) {
    const router = useRouter()

    const [email, setEmail] = useState('')
    const [otp, setOtp] = useState('')
    const [otpSent, setOtpSent] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const isForgot = mode === 'forgot'

    const [secondsLeft, setSecondsLeft] = useState(300)
    const otpRefs = useRef<(HTMLInputElement | null)[]>([])

    // Add useRef to your React imports.

    useEffect(() => {
        if (!otpSent || secondsLeft <= 0) return

        const timer = setInterval(() => {
            setSecondsLeft((prev) => Math.max(0, prev - 1))
        }, 1000)

        return () => clearInterval(timer)
    }, [otpSent, secondsLeft > 0])

    const handleOtpChange = (value: string, index: number) => {
        const digit = value.replace(/\D/g, '').slice(-1)
        const digits = otp.padEnd(6, '').split('')
        digits[index] = digit

        const nextOtp = digits.join('').slice(0, 6)
        setOtp(nextOtp)
        setError('')

        if (digit && index < 5) {
            otpRefs.current[index + 1]?.focus()
        }
    }

    const handleOtpKeyDown = (
        event: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (event.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus()
        }

        if (event.key === 'ArrowLeft' && index > 0) {
            otpRefs.current[index - 1]?.focus()
        }

        if (event.key === 'ArrowRight' && index < 5) {
            otpRefs.current[index + 1]?.focus()
        }
    }

    const handleOtpPaste = (
        event: React.ClipboardEvent<HTMLInputElement>
    ) => {
        event.preventDefault()

        const pasted = event.clipboardData
            .getData('text')
            .replace(/\D/g, '')
            .slice(0, 6)

        setOtp(pasted)
        otpRefs.current[Math.min(pasted.length, 5)]?.focus()
    }

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60)
        const remaining = seconds % 60

        return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`
    }


    // Send OTP to admin email
    async function handleSendOTP(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault()

        setError('')
        setSuccess('')
        setLoading(true)

        try {
            const response = await fetch(
                `${API_URL}/auth/send-otp`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                    body: JSON.stringify({ email }),
                }
            )

            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(data.message || 'Unable to send OTP')
            }

            setOtpSent(true);
            toast.add({
                type: "success",
                description: 'Verification code sent successfully.',
            })

            // setSuccess('Verification code sent successfully.')
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Something went wrong. Please try again.'
            )
            toast.add({
                type: "error",
                description: err instanceof Error
                    ? err.message
                    : 'Something went wrong. Please try again.',
            })
        } finally {
            setLoading(false)
        }
    }

    // Verify OTP
    async function handleVerifyOTP(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault()

        if (!/^\d{6}$/.test(otp)) {
            setError('Please enter a valid 6-digit OTP.')
            return
        }

        setError('')
        setSuccess('')
        setLoading(true)

        try {
            const response = await fetch(
                `${API_URL}/auth/verify-otp`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        email,
                        otp,
                    }),
                }
            )

            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(data.message || 'OTP verification failed')
            }

            setSuccess('Login successful! Redirecting...')

            router.replace('/admin')
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Invalid OTP. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    // Resend OTP
    async function handleResendOTP() {
        setOtp('')
        setError('')
        setSuccess('')
        setLoading(true)

        try {
            const response = await fetch(
                `${API_URL}/auth/send-otp`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                    body: JSON.stringify({ email }),
                }
            )

            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(data.message || 'Unable to resend OTP')
            }

            setSuccess('A new verification code has been sent.')
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Unable to resend OTP.'
            )
        } finally {
            setLoading(false)
        }
    }

    function changeEmail() {
        setOtpSent(false)
        setOtp('')
        setError('')
        setSuccess('')
    }

    return (
        <main className="min-h-screen bg-[#f8fafc] lg:grid lg:grid-cols-2">

            {/* Left Story Section */}
            <section
                aria-label="Codeewine introduction"
                className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#101827] px-12 py-10 text-white lg:flex xl:px-20"
            >
                <div className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[100px]" />

                <div className="pointer-events-none absolute -right-32 bottom-0 h-[450px] w-[450px] rounded-full bg-violet-500/10 blur-[100px]" />

                <Link
                    className="brand relative z-10"
                    href="/"
                    aria-label="Codeewine home"
                >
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

                <div className="relative z-10 max-w-xl">
                    <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-indigo-300">
                        <Sparkles size={14} />
                        YOUR SPACE, IN FOCUS
                    </span>

                    <h1 className="text-5xl font-semibold leading-[1.15] tracking-tight xl:text-6xl">
                        Make room for
                        <br />
                        <span className="text-primary">
                            what matters.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-md text-base leading-8 text-slate-400">
                        A clearer view of your business starts here.
                        Your workspace is ready when you are.
                    </p>

                    <div className="mt-12 flex items-center gap-3">
                        <div className="flex -space-x-2">
                            <span className="h-8 w-8 rounded-full border-2 border-[#101827] bg-indigo-400" />
                            <span className="h-8 w-8 rounded-full border-2 border-[#101827] bg-violet-400" />
                            <span className="h-8 w-8 rounded-full border-2 border-[#101827] bg-sky-400" />
                        </div>

                        <span className="text-xs text-slate-400">
                            Thoughtful tools for growing teams.
                        </span>
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-500">
                    <span>© 2026 Codeewine</span>
                    <span>Built for better work.</span>
                </div>
            </section>

            {/* Authentication Section */}
            <section className="flex min-h-screen flex-col items-center justify-center px-5 py-10 sm:px-10 lg:px-12">

                {/* Mobile Brand */}
                <Link
                    href="/"
                    className="mb-12 flex items-center gap-3 text-xl font-bold tracking-tight text-slate-900 lg:hidden"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
                        <span className="h-3 w-3 rotate-45 rounded-sm bg-white" />
                    </span>
                    codeewine
                </Link>

                <div className="w-full max-w-[430px]">

                    {/* Heading Icon */}
                    <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-primary">
                        {otpSent ? (
                            <ShieldCheck size={21} />
                        ) : isForgot ? (
                            <LockKeyhole size={21} />
                        ) : (
                            <Sparkles size={21} />
                        )}
                    </div>

                    {/* Heading */}
                    <p className="mb-3 text-xs font-bold tracking-[0.18em] text-primary">
                        {isForgot
                            ? 'ACCOUNT RECOVERY'
                            : otpSent
                                ? 'EMAIL VERIFICATION'
                                : 'WELCOME BACK'}
                    </p>

                    <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                        {isForgot
                            ? 'Reset your password'
                            : otpSent
                                ? 'Verify your email'
                                : 'Sign in to your account'}
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-slate-500">
                        {isForgot
                            ? 'Enter your registered email address to recover your account.'
                            : otpSent
                                ? 'We have sent a 6-digit verification code to your email address.'
                                : 'Enter your registered admin email to access your workspace securely.'}
                    </p>

                    {/* Error Message */}
                    {error && (
                        <div
                            className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                            role="alert"
                        >
                            {error}
                        </div>
                    )}

                    {/* Success Message */}
                    {success && (
                        <div
                            className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
                            role="status"
                        >
                            {success}
                        </div>
                    )}

                    {/* OTP Verification Section */}
                    {otpSent && !isForgot ? (

                        <form onSubmit={handleVerifyOTP} className="mt-9 space-y-7">

                            <div className="text-center">
                                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                                    <ShieldCheck size={30} strokeWidth={1.8} />
                                </div>

                                <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                                    Verify your email
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    We've sent a verification code to
                                </p>

                                <p className="mt-1 text-sm font-semibold text-slate-800">
                                    {email}
                                </p>
                            </div>

                            <div>
                                <label className="mb-3 block text-sm font-semibold text-slate-700">
                                    Enter 6-digit code
                                </label>

                                <div className="flex justify-between gap-2 sm:gap-3">
                                    {Array.from({ length: 6 }).map((_, index) => (
                                        <input
                                            key={index}
                                            ref={(element) => {
                                                otpRefs.current[index] = element
                                            }}
                                            type="text"
                                            inputMode="numeric"
                                            autoComplete="one-time-code"
                                            value={otp[index] || ''}
                                            maxLength={1}
                                            onChange={(event) =>
                                                handleOtpChange(event.target.value, index)
                                            }
                                            onKeyDown={(event) =>
                                                handleOtpKeyDown(event, index)
                                            }
                                            onPaste={handleOtpPaste}
                                            className="h-14 min-w-0 w-full rounded-xl border border-slate-200 bg-white text-center text-xl font-bold text-slate-900 outline-none transition-all focus:border-indigo-500 focus:bg-indigo-50/30 focus:ring-4 focus:ring-indigo-500/10"
                                            aria-label={`OTP digit ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                                <span className="text-xs font-medium text-slate-500">
                                    OTP expires in
                                </span>

                                <span className="text-sm font-bold tabular-nums text-indigo-600">
                                    {formatTime(secondsLeft)}
                                </span>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || otp.length !== 6 || secondsLeft === 0}
                                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading ? 'Verifying...' : 'Verify & Sign In'}
                                <ArrowRight size={17} />
                            </button>

                            <div className="space-y-4 text-center">
                                <p className="text-sm text-slate-500">
                                    Didn't receive the code?
                                </p>

                                <button
                                    type="button"
                                    onClick={handleResendOTP}
                                    disabled={loading}
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
                                >
                                    <RefreshCw size={15} />
                                    Resend OTP
                                </button>

                                <button
                                    type="button"
                                    onClick={changeEmail}
                                    className="flex w-full items-center justify-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800"
                                >
                                    <ArrowLeft size={15} />
                                    Change email address
                                </button>
                            </div>
                        </form>

                    ) : (
                        /* Email Section */
                        <form
                            className="mt-9 space-y-6"
                            onSubmit={handleSendOTP}
                        >
                            <div>
                                <label
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                    htmlFor="auth-email"
                                >
                                    Email address
                                </label>

                                <div className="group flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition-all focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10">
                                    <Mail
                                        size={18}
                                        className="shrink-0 text-slate-400 group-focus-within:text-indigo-500"
                                    />

                                    <input
                                        id="auth-email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="you@company.com"
                                        value={email}
                                        onChange={(event) => {
                                            setEmail(event.target.value)
                                            setError('')
                                        }}
                                        required
                                        className="h-full w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading
                                    ? 'Sending OTP...'
                                    : isForgot
                                        ? 'Send reset instructions'
                                        : 'Send Login OTP'}

                                <ArrowRight
                                    size={17}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </button>

                            {isForgot && (
                                <p className="text-center text-xs text-slate-500">
                                    Password recovery API is not connected yet.
                                </p>
                            )}
                        </form>
                    )}

                    {/* Bottom Links */}
                    {isForgot ? (
                        <Link
                            href="/login"
                            className="mt-9 flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600"
                        >
                            <ArrowLeft size={16} />
                            Back to sign in
                        </Link>
                    ) : (
                        !otpSent && (
                            <p className="mt-9 text-center text-sm text-slate-500">
                                New to Codeewine?{' '}
                                <span className="font-semibold text-indigo-600">
                                    Contact your workspace admin
                                </span>
                            </p>
                        )
                    )}
                </div>

                {/* Legal Footer */}
                <p className="mt-auto pt-12 text-center text-xs leading-6 text-slate-400">
                    By continuing, you agree to our{' '}
                    <a href="#terms" className="font-medium text-slate-600 hover:text-indigo-600">
                        Terms of Service
                    </a>
                    {' '}and{' '}
                    <a href="#privacy" className="font-medium text-slate-600 hover:text-indigo-600">
                        Privacy Policy
                    </a>.
                </p>
            </section>
        </main>
    )
}
