
"use client";

import { useState } from "react";
import {
    Bell,
    Mail,
    Smartphone,
    MessageSquare,
    ShieldCheck,
    CreditCard,
    Users,
    ShoppingBag,
    Activity,
    Save,
    Clock,
    BellRing,
} from "lucide-react";

interface NotificationChannel {
    email: boolean;
    push: boolean;
    sms: boolean;
    inApp: boolean;
}

interface NotificationType {
    security: NotificationChannel;
    payments: NotificationChannel;
    orders: NotificationChannel;
    userActivity: NotificationChannel;
    systemUpdates: NotificationChannel;
    marketing: NotificationChannel;
}

const initialNotifications: NotificationType = {
    security: {
        email: true,
        push: true,
        sms: true,
        inApp: true,
    },
    payments: {
        email: true,
        push: true,
        sms: false,
        inApp: true,
    },
    orders: {
        email: true,
        push: true,
        sms: false,
        inApp: true,
    },
    userActivity: {
        email: false,
        push: true,
        sms: false,
        inApp: true,
    },
    systemUpdates: {
        email: true,
        push: false,
        sms: false,
        inApp: true,
    },
    marketing: {
        email: false,
        push: false,
        sms: false,
        inApp: false,
    },
};

export default function NotificationSettings() {
    const [notifications, setNotifications] =
        useState<NotificationType>(initialNotifications);

    const [preferences, setPreferences] = useState({
        enableAll: true,
        sound: true,
        desktopNotifications: true,
        doNotDisturb: false,
        frequency: "instant",
        digestTime: "09:00",
    });

    const [saving, setSaving] = useState(false);

    const updateNotification = (
        category: keyof NotificationType,
        channel: keyof NotificationChannel,
        value: boolean
    ) => {
        setNotifications((prev) => ({
            ...prev,
            [category]: {
                ...prev[category],
                [channel]: value,
            },
        }));
    };

    const updatePreference = (
        key: keyof typeof preferences,
        value: boolean | string
    ) => {
        setPreferences((prev) => ({
            ...prev,
            [key]: value,
        }));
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
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? "bg-blue-600" : "bg-gray-300"
                }`}
        >
            <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${checked ? "left-6" : "left-1"
                    }`}
            />
        </button>
    );

    const notificationCategories = [
        {
            id: "security" as const,
            title: "Security Alerts",
            description: "Login attempts, password changes and suspicious activity.",
            icon: ShieldCheck,
            color: "bg-red-50 text-red-600",
        },
        {
            id: "payments" as const,
            title: "Payment Notifications",
            description: "Successful payments, failed transactions and refunds.",
            icon: CreditCard,
            color: "bg-green-50 text-green-600",
        },
        {
            id: "orders" as const,
            title: "Order Notifications",
            description: "New orders, order status and delivery updates.",
            icon: ShoppingBag,
            color: "bg-blue-50 text-blue-600",
        },
        {
            id: "userActivity" as const,
            title: "User Activity",
            description: "New registrations, user updates and account activity.",
            icon: Users,
            color: "bg-purple-50 text-purple-600",
        },
        {
            id: "systemUpdates" as const,
            title: "System Updates",
            description: "Maintenance, system errors and software updates.",
            icon: Activity,
            color: "bg-orange-50 text-orange-600",
        },
        {
            id: "marketing" as const,
            title: "Marketing & Promotions",
            description: "Product announcements, newsletters and promotions.",
            icon: Mail,
            color: "bg-pink-50 text-pink-600",
        },
    ];

    const channels = [
        { id: "email" as const, label: "Email", icon: Mail },
        { id: "push" as const, label: "Push", icon: BellRing },
        { id: "sms" as const, label: "SMS", icon: Smartphone },
        { id: "inApp" as const, label: "In-App", icon: MessageSquare },
    ];

    const handleSave = async () => {
        setSaving(true);

        try {
            const response = await fetch("/api/settings/notifications", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    notifications,
                    preferences,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to save notification settings");
            }

            alert("Notification settings saved successfully!");
        } catch (error) {
            console.error(error);
            alert("Unable to save notification settings");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900">
                    Notification Settings
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Manage how and when you receive notifications.
                </p>
            </div>

            {/* Global Notification Status */}
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-blue-100 p-3">
                            <Bell className="text-blue-600" size={23} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-blue-900">
                                Enable Notifications
                            </h3>
                            <p className="mt-1 text-sm text-blue-700">
                                Manage your notification preferences.
                            </p>
                        </div>
                    </div>

                    <Toggle
                        checked={preferences.enableAll}
                        onChange={(value) =>
                            updatePreference("enableAll", value)
                        }
                    />
                </div>
            </div>

            {/* Notification Channels */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5">
                    <h3 className="font-semibold text-gray-900">
                        Notification Channels
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Choose where you want to receive notifications.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {channels.map((channel) => {
                        const Icon = channel.icon;

                        return (
                            <div
                                key={channel.id}
                                className="flex items-center gap-3 rounded-lg border border-gray-100 p-4"
                            >
                                <div className="rounded-lg bg-gray-100 p-2">
                                    <Icon size={19} className="text-gray-600" />
                                </div>
                                <span className="text-sm font-medium text-gray-700">
                                    {channel.label}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Notification Preferences */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-6">
                    <h3 className="font-semibold text-gray-900">
                        Notification Preferences
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Customize notifications for different activities.
                    </p>
                </div>

                <div className="space-y-5">
                    {/* Table Header */}
                    <div className="hidden grid-cols-[1fr_repeat(4,80px)] gap-3 border-b border-gray-100 pb-4 md:grid">
                        <span className="text-xs font-semibold uppercase text-gray-400">
                            Notification Type
                        </span>

                        {channels.map((channel) => (
                            <span
                                key={channel.id}
                                className="text-center text-xs font-semibold text-gray-500"
                            >
                                {channel.label}
                            </span>
                        ))}
                    </div>

                    {/* Notification Rows */}
                    {notificationCategories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <div
                                key={category.id}
                                className="grid gap-4 border-b border-gray-100 pb-5 last:border-0 last:pb-0 md:grid-cols-[1fr_repeat(4,80px)] md:items-center md:gap-3"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`rounded-lg p-2 ${category.color}`}>
                                        <Icon size={19} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-800">
                                            {category.title}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {category.description}
                                        </p>
                                    </div>
                                </div>

                                {channels.map((channel) => (
                                    <div
                                        key={channel.id}
                                        className="flex items-center justify-between md:justify-center"
                                    >
                                        <span className="text-xs text-gray-500 md:hidden">
                                            {channel.label}
                                        </span>

                                        <Toggle
                                            checked={
                                                preferences.enableAll &&
                                                notifications[category.id][channel.id]
                                            }
                                            onChange={(value) =>
                                                updateNotification(
                                                    category.id,
                                                    channel.id,
                                                    value
                                                )
                                            }
                                        />
                                    </div>
                                ))}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* General Preferences */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-purple-50 p-2">
                        <SettingsIcon />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            General Preferences
                        </h3>
                        <p className="text-sm text-gray-500">
                            Customize your notification experience.
                        </p>
                    </div>
                </div>

                <div className="space-y-5">
                    {[
                        {
                            key: "sound" as const,
                            title: "Notification Sound",
                            description: "Play sound when a notification arrives.",
                        },
                        {
                            key: "desktopNotifications" as const,
                            title: "Desktop Notifications",
                            description: "Show browser notifications on your desktop.",
                        },
                        {
                            key: "doNotDisturb" as const,
                            title: "Do Not Disturb",
                            description: "Pause non-critical notifications.",
                        },
                    ].map((item) => (
                        <div
                            key={item.key}
                            className="flex items-center justify-between gap-4"
                        >
                            <div>
                                <p className="text-sm font-medium text-gray-800">
                                    {item.title}
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                    {item.description}
                                </p>
                            </div>

                            <Toggle
                                checked={preferences[item.key]}
                                onChange={(value) =>
                                    updatePreference(item.key, value)
                                }
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Frequency */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-orange-50 p-2">
                        <Clock className="text-orange-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Notification Frequency
                        </h3>
                        <p className="text-sm text-gray-500">
                            Choose how often you receive notification summaries.
                        </p>
                    </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                    {[
                        { value: "instant", label: "Instant", description: "As they happen" },
                        { value: "hourly", label: "Hourly", description: "Every hour" },
                        { value: "daily", label: "Daily Digest", description: "Once a day" },
                    ].map((item) => (
                        <button
                            key={item.value}
                            type="button"
                            onClick={() =>
                                updatePreference("frequency", item.value)
                            }
                            className={`rounded-lg border p-4 text-left transition ${preferences.frequency === item.value
                                    ? "border-blue-500 bg-blue-50"
                                    : "border-gray-200 hover:border-gray-300"
                                }`}
                        >
                            <p className="text-sm font-semibold text-gray-800">
                                {item.label}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                {item.description}
                            </p>
                        </button>
                    ))}
                </div>

                {preferences.frequency === "daily" && (
                    <div className="mt-5">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Digest Delivery Time
                        </label>
                        <input
                            type="time"
                            value={preferences.digestTime}
                            onChange={(e) =>
                                updatePreference("digestTime", e.target.value)
                            }
                            className="rounded-lg border border-gray-200 px-4 py-3 text-sm"
                        />
                    </div>
                )}
            </div>

            {/* Save Button */}
            <div className="flex justify-end rounded-xl border border-gray-200 bg-white p-5">
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <Save size={17} />
                    {saving ? "Saving..." : "Save Notification Settings"}
                </button>
            </div>
        </div>
    );
}

function SettingsIcon() {
    return <BellRing className="text-purple-600" size={20} />;
}
