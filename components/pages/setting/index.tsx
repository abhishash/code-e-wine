
"use client";

import { useState } from "react";
import GeneralSettings from "./GeneralSettings";
import SEOSettings from "./SEOSettings";
import EmailSettings from "./EmailSettings";
import SystemSettings from "./SystemSettings";
import SocialSettings from "./SocialSettings";
import ContactSettings from "./ContactSettings";
import BrandingSettings from "./BrandingSettings";
import type { WebsiteSettings } from "@/types/settings";
import { toast } from "@/components/ui/toast";


type SettingsTab =
  | "general"
  | "branding"
  | "contact"
  | "social"
  | "seo"
  | "email"
  | "system";

const tabs: { id: SettingsTab; label: string; icon: string }[] = [
  { id: "general", label: "General", icon: "⚙️" },
  { id: "branding", label: "Branding", icon: "🎨" },
  { id: "contact", label: "Contact Information", icon: "📞" },
  { id: "social", label: "Social Media", icon: "🌐" },
  { id: "seo", label: "SEO Settings", icon: "🔍" },
  { id: "email", label: "Email Configuration", icon: "✉️" },
  { id: "system", label: "System Settings", icon: "🛠️" },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("general");
  const [settings, setSettings] = useState<WebsiteSettings>({
    general: {
      siteName: "CodeRobo Technologies",
      tagline: "Building Digital Solutions",
      siteUrl: "https://coderobo.com",
      description: "We build scalable software solutions.",
    },
    branding: {
      logo: "",
      favicon: "",
      primaryColor: "#2563eb",
    },
    contact: {
      email: "info@coderobo.com",
      phone: "",
      address: "",
    },
    social: {
      facebook: "",
      instagram: "",
      linkedin: "",
      github: "",
    },
    seo: {
      metaTitle: "CodeRobo Technologies",
      metaDescription: "",
      metaKeywords: "",
    },
    email: {
      emailNotifications: true,
      smtpHost: "",
      smtpPort: 587,
      smtpUsername: "",
      smtpPassword: "",
    },
    system: {
      timezone: "Asia/Kolkata",
      maintenanceMode: false,
    },
  });




  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleToggle = (name: "maintenanceMode" | "emailNotifications") => {
    setSettings((prev) => {
      if (name === "maintenanceMode") {
        return {
          ...prev,
          system: {
            ...prev.system,
            maintenanceMode: !prev.system.maintenanceMode,
          },
        };
      } else if (name === "emailNotifications") {
        return {
          ...prev,
          email: {
            ...prev.email,
            emailNotifications: !prev.email.emailNotifications,
          },
        };
      }
      return prev;
    });
  };

  const handleSave = async () => {
    try {
      toast.add({
        type: "success",
        title: "Settings saved successfully!",
      });
    } catch {
      toast.add({
        type: "error",
        title: "Unable to save settings.",
      });
    }
  };





  const updateSettings = <K extends keyof WebsiteSettings>(
    section: K,
    data: Partial<WebsiteSettings[K]>
  ) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...data,
      },
    }));
  };

  return (
    <div className="">

      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Website Settings
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your website configuration and preferences.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Configuration
            </p>

            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${activeTab === tab.id
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50"
                    }`}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-8">

            {activeTab === "general" && (
              <GeneralSettings
                data={settings.general}
                onChange={(data) => updateSettings("general", data)}
              />
            )}

            {activeTab === "branding" && (
              <BrandingSettings
                data={settings.branding}
                onChange={(data) => updateSettings("branding", data)}
              />
            )}

            {activeTab === "contact" && (
              <ContactSettings
                data={settings.contact}
                onChange={(data) => updateSettings("contact", data)}
              />
            )}

            {activeTab === "social" && (
              <SocialSettings
                data={settings.social}
                onChange={(data) => updateSettings("social", data)}
              />
            )}

            {activeTab === "seo" && (
              <SEOSettings
                data={settings.seo}
                onChange={(data) => updateSettings("seo", data)}
              />
            )}

            {activeTab === "email" && (
              <EmailSettings
                data={settings.email}
                onChange={(data) => updateSettings("email", data)}
              />
            )}

            {activeTab === "system" && (
              <SystemSettings
                data={settings.system}
                onChange={(data) => updateSettings("system", data)}
              />
            )}

            {/* Footer */}
            <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
              <button
                onClick={handleSave}
                className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
