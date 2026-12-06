"use client";

import { useState } from "react";

// import EmailSettings from "@/components/settings/EmailSettings";
// import SystemSettings from "@/components/settings/SystemSettings";

import type {
    EmailSettingsType,
    SystemSettingsType,
} from "@/types/settings";
import EmailSettings from "@/components/pages/setting/EmailSettings";
import SystemSettings from "@/components/pages/setting/SystemSettings";

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("system");

    const [systemSettings, setSystemSettings] =
        useState<SystemSettingsType>({
            timezone: "Asia/Kolkata",
            maintenanceMode: false,
        });

    const [emailSettings, setEmailSettings] =
        useState<EmailSettingsType>({
            emailNotifications: true,
            smtpHost: "smtp.gmail.com",
            smtpPort: 587,
            smtpUsername: "",
            smtpPassword: "",
        });

    const handleSystemChange = (
        updatedData: Partial<SystemSettingsType>
    ) => {
        setSystemSettings((prev) => ({
            ...prev,
            ...updatedData,
        }));
    };

    const handleEmailChange = (
        updatedData: Partial<EmailSettingsType>
    ) => {
        setEmailSettings((prev) => ({
            ...prev,
            ...updatedData,
        }));
    };

    const handleSave = async () => {
        try {
            const response = await fetch("/api/settings", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    system: systemSettings,
                    email: emailSettings,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to save settings");
            }

            alert("Settings saved successfully!");
        } catch (error) {
            console.error(error);
            alert("Unable to save settings");
        }
    };

    return (
        <div className="space-y-4">
            {/* Tabs */}
            <div className="flex gap-3 border-b">
                <button
                    onClick={() => setActiveTab("system")}
                    className={`px-4 py-3 text-sm font-medium ${activeTab === "system"
                        ? "border-b-2 border-blue-600 text-blue-600"
                        : "text-gray-500"
                        }`}
                >
                    System Settings
                </button>

                <button
                    onClick={() => setActiveTab("email")}
                    className={`px-4 py-3 text-sm font-medium ${activeTab === "email"
                        ? "border-b-2 border-blue-600 text-blue-600"
                        : "text-gray-500"
                        }`}
                >
                    Email Settings
                </button>
            </div>

            {/* Settings Forms */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">

                {activeTab === "system" && (
                    <SystemSettings
                        data={systemSettings}
                        onChange={handleSystemChange}
                    />
                )}

                {activeTab === "email" && (
                    <EmailSettings
                        data={emailSettings}
                        onChange={handleEmailChange}
                    />
                )}

                <div className="mt-8 flex justify-end border-t pt-5">
                    <button
                        onClick={handleSave}
                        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Save Changes
                    </button>
                </div>

            </div>
        </div>
    );
}