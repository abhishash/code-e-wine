
import type { SystemSettingsType } from "@/types/settings";

interface Props {
    data: SystemSettingsType;
    onChange: (data: Partial<SystemSettingsType>) => void;
}

export default function SystemSettings({ data, onChange }: Props) {
    return (
        <section className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold text-gray-900">
                    System Settings
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Manage system preferences.
                </p>
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Timezone
                </label>

                <select
                    value={data.timezone}
                    onChange={(e) => onChange({ timezone: e.target.value })}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
                >
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">America/New_York</option>
                </select>
            </div>

            <label className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                <div>
                    <p className="text-sm font-medium text-gray-800">
                        Maintenance Mode
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                        Temporarily disable public website access.
                    </p>
                </div>

                <input
                    type="checkbox"
                    checked={data.maintenanceMode}
                    onChange={(e) => onChange({ maintenanceMode: e.target.checked })}
                    className="h-5 w-5 accent-blue-600"
                />
            </label>
        </section>
    );
}
