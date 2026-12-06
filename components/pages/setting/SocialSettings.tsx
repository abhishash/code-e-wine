
import type { SocialSettingsType } from "@/types/settings";

interface Props {
  data: SocialSettingsType;
  onChange: (data: Partial<SocialSettingsType>) => void;
}

export default function SocialSettings({ data, onChange }: Props) {
  const fields: (keyof SocialSettingsType)[] = [
    "facebook",
    "instagram",
    "linkedin",
    "github",
  ];

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Social Media Settings
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Configure your social media profile URLs.
        </p>
      </div>

      <div className="space-y-5">
        {fields.map((field) => (
          <div key={field}>
            <label className="mb-2 block text-sm font-medium capitalize text-gray-700">
              {field}
            </label>

            <input
              type="url"
              placeholder={`Enter ${field} URL`}
              value={data[field]}
              onChange={(e) => onChange({ [field]: e.target.value })}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
