
"use client";

import { useState } from "react";
import {
    ShieldCheck,
    Lock,
    Smartphone,
    Monitor,
    Laptop,
    Bell,
    KeyRound,
    LogOut,
    Trash2,
    Eye,
    EyeOff,
    CheckCircle2,
    AlertTriangle,
    Clock,
    Globe,
} from "lucide-react";

export default function AccountSecuritySettings() {
    const [twoFactor, setTwoFactor] = useState(false);
    const [loginAlerts, setLoginAlerts] = useState(true);
    const [rememberDevice, setRememberDevice] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    const [password, setPassword] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [sessions] = useState([
        {
            id: 1,
            device: "Windows PC",
            browser: "Chrome",
            location: "New Delhi, India",
            lastActive: "Active now",
            current: true,
            icon: Monitor,
        },
        {
            id: 2,
            device: "Android Device",
            browser: "Chrome Mobile",
            location: "Noida, India",
            lastActive: "2 hours ago",
            current: false,
            icon: Smartphone,
        },
        {
            id: 3,
            device: "MacBook",
            browser: "Safari",
            location: "Delhi, India",
            lastActive: "Yesterday",
            current: false,
            icon: Laptop,
        },
    ]);

    const handlePasswordChange = async () => {
        if (
            !password.currentPassword ||
            !password.newPassword ||
            !password.confirmPassword
        ) {
            alert("Please fill all password fields");
            return;
        }

        if (password.newPassword !== password.confirmPassword) {
            alert("New password and confirm password do not match");
            return;
        }

        if (password.newPassword.length < 8) {
            alert("Password must be at least 8 characters");
            return;
        }

        try {
            const response = await fetch("/api/auth/change-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(password),
            });

            if (!response.ok) {
                throw new Error("Password update failed");
            }

            alert("Password updated successfully!");

            setPassword({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });
        } catch (error) {
            console.error(error);
            alert("Unable to update password");
        }
    };

    const handleRevokeSession = async (sessionId: number) => {
        if (!confirm("Are you sure you want to revoke this session?")) {
            return;
        }

        // Connect to your session revocation API.
        console.log("Revoke session:", sessionId);
    };

    const handleDeleteAccount = () => {
        const confirmed = confirm(
            "Are you sure you want to delete your account? This action cannot be undone."
        );

        if (confirmed) {
            // Connect to your secure account deletion API.
            console.log("Account deletion requested");
        }
    };

    const Toggle = ({
        checked,
        onChange,
    }: {
        checked: boolean;
        onChange: (value: boolean) => void;
    }) => (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-blue-600" : "bg-gray-300"
                }`}
        >
            <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${checked ? "left-6" : "left-1"
                    }`}
            />
        </button>
    );

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900">
                    Account & Security
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Manage your account security, authentication and active devices.
                </p>
            </div>

            {/* Security Status */}
            <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                <div className="flex items-center gap-3">
                    <div className="rounded-full bg-green-100 p-3">
                        <ShieldCheck className="text-green-600" size={24} />
                    </div>

                    <div>
                        <h3 className="font-semibold text-green-800">
                            Your account is protected
                        </h3>
                        <p className="mt-1 text-sm text-green-700">
                            Keep your security settings updated to protect your account.
                        </p>
                    </div>
                </div>
            </div>

            {/* Account Information */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-blue-50 p-2">
                        <KeyRound className="text-blue-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Account Information
                        </h3>
                        <p className="text-sm text-gray-500">
                            Your account details and verification status.
                        </p>
                    </div>
                </div>

                <div className="divide-y divide-gray-100">
                    <div className="flex items-center justify-between py-4">
                        <div>
                            <p className="text-sm font-medium text-gray-700">
                                Email Address
                            </p>
                            <p className="mt-1 text-sm text-gray-500">
                                john@example.com
                            </p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-medium text-green-600">
                            <CheckCircle2 size={15} /> Verified
                        </span>
                    </div>

                    <div className="flex items-center justify-between py-4">
                        <div>
                            <p className="text-sm font-medium text-gray-700">
                                Account Status
                            </p>
                            <p className="mt-1 text-sm text-gray-500">
                                Your account is currently active.
                            </p>
                        </div>
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                            Active
                        </span>
                    </div>

                    <div className="flex items-center justify-between py-4">
                        <div>
                            <p className="text-sm font-medium text-gray-700">
                                Account Type
                            </p>
                            <p className="mt-1 text-sm text-gray-500">
                                Administrator
                            </p>
                        </div>
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                            Admin
                        </span>
                    </div>
                </div>
            </div>

            {/* Two Factor Authentication */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-purple-50 p-2">
                        <Smartphone className="text-purple-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Two-Factor Authentication
                        </h3>
                        <p className="text-sm text-gray-500">
                            Add another layer of security to your account.
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-gray-100 p-4">
                    <div>
                        <p className="text-sm font-medium text-gray-800">
                            Enable Two-Factor Authentication
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                            Require a second verification step during login.
                        </p>
                    </div>

                    <Toggle checked={twoFactor} onChange={setTwoFactor} />
                </div>

                {twoFactor && (
                    <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50 p-4">
                        <p className="text-sm text-blue-800">
                            Two-factor authentication setup is required.
                            Connect an authenticator app or verification service
                            to activate it securely.
                        </p>
                    </div>
                )}
            </div>

            {/* Login Preferences */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-orange-50 p-2">
                        <Bell className="text-orange-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Login Preferences
                        </h3>
                        <p className="text-sm text-gray-500">
                            Manage login notifications and trusted devices.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Login Alerts
                            </p>
                            <p className="text-xs text-gray-500">
                                Notify me when a new device logs in.
                            </p>
                        </div>
                        <Toggle checked={loginAlerts} onChange={setLoginAlerts} />
                    </div>

                    <div className="border-t border-gray-100" />

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Remember Trusted Devices
                            </p>
                            <p className="text-xs text-gray-500">
                                Remember recognized devices for future logins.
                            </p>
                        </div>
                        <Toggle checked={rememberDevice} onChange={setRememberDevice} />
                    </div>
                </div>
            </div>

            {/* Change Password */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-green-50 p-2">
                        <Lock className="text-green-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Password & Authentication
                        </h3>
                        <p className="text-sm text-gray-500">
                            Update your account password.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    {[
                        { label: "Current Password", key: "currentPassword" as const },
                        { label: "New Password", key: "newPassword" as const },
                        { label: "Confirm Password", key: "confirmPassword" as const },
                    ].map((field) => (
                        <div key={field.key}>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                {field.label}
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password[field.key]}
                                    onChange={(e) =>
                                        setPassword((prev) => ({
                                            ...prev,
                                            [field.key]: e.target.value,
                                        }))
                                    }
                                    placeholder={`Enter ${field.label.toLowerCase()}`}
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-12 text-sm outline-none focus:border-blue-500"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3 text-gray-400"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="flex justify-end pt-2">
                        <button
                            onClick={handlePasswordChange}
                            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Update Password
                        </button>
                    </div>
                </div>
            </div>

            {/* Active Sessions */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-indigo-50 p-2">
                        <Monitor className="text-indigo-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Active Sessions
                        </h3>
                        <p className="text-sm text-gray-500">
                            Review devices currently accessing your account.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    {sessions.map((session) => {
                        const DeviceIcon = session.icon;

                        return (
                            <div
                                key={session.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-gray-100 p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-gray-100 p-3">
                                        <DeviceIcon size={21} className="text-gray-600" />
                                    </div>

                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="text-sm font-semibold text-gray-800">
                                                {session.device}
                                            </p>
                                            {session.current && (
                                                <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">
                                                    Current Device
                                                </span>
                                            )}
                                        </div>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {session.browser} · {session.location}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            {session.lastActive}
                                        </p>
                                    </div>
                                </div>

                                {!session.current && (
                                    <button
                                        onClick={() => handleRevokeSession(session.id)}
                                        className="text-sm font-medium text-red-600 hover:text-red-700"
                                    >
                                        Revoke
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>

                <button className="mt-5 flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700">
                    <LogOut size={16} />
                    Log out from all other devices
                </button>
            </div>

            {/* Delete Account */}
            <div className="rounded-xl border border-red-200 bg-white p-6">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-red-50 p-2">
                            <AlertTriangle className="text-red-600" size={20} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-900">
                                Delete Account
                            </h3>
                            <p className="mt-1 max-w-xl text-sm text-gray-500">
                                Permanently delete your account and associated data.
                                This action requires additional verification.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleDeleteAccount}
                        className="shrink-0 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                        Delete Account
                    </button>
                </div>
            </div>

        </div>
    );
}
