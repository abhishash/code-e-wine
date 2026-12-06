"use client";

import { useState } from "react";
import type { BrandingSettingsType } from "@/types/settings";
import BrandingSettings from "@/components/pages/setting/BrandingSettings";

export default function AppearanceSettings() {
    const [branding, setBranding] = useState<BrandingSettingsType>({
        primaryColor: "#2563eb",
        favicon: "",
        logo: "",
    });

    const handleChange = (
        updatedData: Partial<BrandingSettingsType>
    ) => {
        setBranding((prev) => ({
            ...prev,
            ...updatedData,
        }));
    };

    const handleSave = async () => {
        try {
            const response = await fetch("/api/settings/branding", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(branding),
            });

            if (!response.ok) {
                throw new Error("Failed to save branding settings");
            }

            alert("Appearance settings saved successfully!");
        } catch (error) {
            console.error(error);
            alert("Something went wrong!");
        }
    };

    return (
        <div className="space-y-6">

            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <BrandingSettings
                    data={branding}
                    onChange={handleChange}
                />

                {/* Preview */}
                <div className="mt-8 border-t border-gray-200 pt-6">
                    <h3 className="mb-4 text-sm font-semibold text-gray-800">
                        Brand Color Preview
                    </h3>

                    <div className="rounded-lg border border-gray-200 p-5">
                        <button
                            style={{ backgroundColor: branding.primaryColor }}
                            className="rounded-lg px-5 py-2.5 text-sm font-medium text-white"
                        >
                            Sample Button
                        </button>

                        <p className="mt-3 text-sm text-gray-500">
                            This is how your primary brand color will look.
                        </p>
                    </div>
                </div>

                {/* Save Button */}
                <div className="mt-8 flex justify-end border-t border-gray-200 pt-5">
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