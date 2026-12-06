
import type { BrandingSettingsType } from "@/types/settings";

interface Props {
  data: BrandingSettingsType;
  onChange: (data: Partial<BrandingSettingsType>) => void;
}

export default function BrandingSettings({ data, onChange }: Props) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Branding Settings
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your logo, favicon and brand identity.
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Website Logo
          </label>
          <input
            type="file"
            accept="image/*"
            className="w-full rounded-lg border border-gray-200 p-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Favicon
          </label>
          <input
            type="file"
            accept="image/*"
            className="w-full rounded-lg border border-gray-200 p-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Primary Brand Color
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={data.primaryColor}
              onChange={(e) => onChange({ primaryColor: e.target.value })}
              className="h-11 w-16 cursor-pointer rounded border"
            />
            <span className="text-sm text-gray-600">
              {data.primaryColor}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
