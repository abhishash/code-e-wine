
"use client";

import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import GeneralSettings from "@/components/pages/setting/GeneralSettings";
import { defaultGeneralSettings, GeneralSettingsType } from "@/types/settings";
import { useGetGeneralSettingQuery } from "@/lib/redux/features/settingApi";

export default function GeneralSettingsPage() {
  const [settings, setSettings] =
    useState<GeneralSettingsType>(defaultGeneralSettings);

  const handleChange = (
    updatedData: Partial<GeneralSettingsType>
  ) => {
    setSettings((prev) => ({
      ...prev,
      ...updatedData,
    }));
  };
  const { data, isLoading } = useGetGeneralSettingQuery();

  console.log(data, isLoading);

  const handleSave = async () => {
    try {
      // Connect your API here
      console.log("Saving settings:", settings);
      alert("General settings saved successfully!");
    } catch {
      alert("Failed to save settings.");
    }
  };

  const handleReset = () => {
    setSettings(defaultGeneralSettings);
  };

  return (
    <div className="rounded-xl bg-white p-6">
      <div className="space-y-4">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              General Settings
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your website's general configuration.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </div>

        <GeneralSettings
          data={settings}
          onChange={handleChange}
        />

      </div>
    </div>
  );
}
