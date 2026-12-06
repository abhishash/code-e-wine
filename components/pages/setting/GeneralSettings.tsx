
import type { GeneralSettingsType } from "@/types/settings";

interface Props {
  data: GeneralSettingsType;
  onChange: (data: Partial<GeneralSettingsType>) => void;
}

export default function GeneralSettings({ data, onChange }: Props) {
  return (
    <div className="grid gap-5">
      {[
        { label: "Website Name", name: "siteName" },
        { label: "Website URL", name: "siteUrl" },
        { label: "Tagline", name: "tagline" },
      ].map((field) => (
        <div key={field.name}>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            {field.label}
          </label>
          <input
            value={data[field.name as keyof GeneralSettingsType]}
            onChange={(e) =>
              onChange({ [field.name]: e.target.value })
            }
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      ))}

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Website Description
        </label>
        <textarea
          rows={4}
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>
    </div>
  );
}
