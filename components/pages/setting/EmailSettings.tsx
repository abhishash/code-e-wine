
import type { EmailSettingsType } from "@/types/settings";

interface Props {
  data: EmailSettingsType;
  onChange: (data: Partial<EmailSettingsType>) => void;
}

export default function EmailSettings({ data, onChange }: Props) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Email Configuration
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Configure your SMTP server.
        </p>
      </div>

      <div className="space-y-5">
        <label className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Enable Email Notifications
          </span>
          <input
            type="checkbox"
            checked={data.emailNotifications}
            onChange={(e) =>
              onChange({ emailNotifications: e.target.checked })
            }
            className="h-5 w-5 accent-blue-600"
          />
        </label>

        <input
          placeholder="SMTP Host"
          value={data.smtpHost}
          onChange={(e) => onChange({ smtpHost: e.target.value })}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
        />

        <input
          type="number"
          placeholder="SMTP Port"
          value={data.smtpPort}
          onChange={(e) => onChange({ smtpPort: Number(e.target.value) })}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
        />

        <input
          placeholder="SMTP Username"
          value={data.smtpUsername}
          onChange={(e) => onChange({ smtpUsername: e.target.value })}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
        />

        <input
          type="password"
          placeholder="SMTP Password (leave blank to keep existing)"
          value={data.smtpPassword ?? ""}
          onChange={(e) => onChange({ smtpPassword: e.target.value })}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
        />
      </div>
    </section>
  );
}
