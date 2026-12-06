
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Settings,
    ChevronDown,
    SlidersHorizontal,
    User,
    ShieldCheck,
    Bell,
    Palette,
    CreditCard,
    Mail,
    Server,
    LifeBuoy,
} from "lucide-react";
import { NavButton } from "./admin-panel";

const settingsMenus = [
    {
        label: "General Settings",
        icon: SlidersHorizontal,
        link: "/admin/setting/general",
    },
    {
        label: "Profile Settings",
        icon: User,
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
        label: "System Settings",
        icon: Server,
        link: "/admin/setting/system",
    },
];

export default function SettingsMenu({ pathname }: { pathname: string }) {
    const [isOpen, setIsOpen] = useState(
        pathname.startsWith("/admin/setting")
    );

    const isActive = pathname.startsWith("/admin/setting");

    return (
        <div className="mt-8">
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.15em] text-slate-400">
                PREFERENCES
            </p>

            <div className="space-y-1">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition ${isActive
                        ? "bg-indigo-50 text-indigo-600"
                        : "text-slate-600 hover:bg-slate-100"
                        }`}
                >
                    <span className="flex items-center gap-3">
                        <Settings size={18} />
                        Settings
                    </span>

                    <ChevronDown
                        size={16}
                        className={`transition-transform ${isOpen ? "rotate-180" : ""
                            }`}
                    />
                </button>

                {isOpen && (
                    <div className="ml-5 space-y-1 border-l border-slate-200 pl-3">
                        {settingsMenus.map((item) => {
                            const Icon = item.icon;
                            const active = pathname === item.link;

                            return (
                                <Link
                                    key={item.link}
                                    href={item.link}
                                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-xs transition ${active
                                        ? "bg-indigo-50 font-semibold text-indigo-600"
                                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                                        }`}
                                >
                                    <Icon size={15} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                )}

                <NavButton
                    label="Help center"
                    icon={LifeBuoy}
                    active={pathname === "/admin/help-center"}
                    link="/admin/help-center"
                />
            </div>
        </div>
    );
}
