
import type { ContactSettingsType } from "@/types/settings";

interface Props {
  data: ContactSettingsType;
  onChange: (data: Partial<ContactSettingsType>) => void;
}

export default function ContactSettings({ data, onChange }: Props) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Contact Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your business contact information.
        </p>
      </div>

      <div className="space-y-5">
        <input
          type="email"
          placeholder="Business Email"
          value={data.email}
          onChange={(e) => onChange({ email: e.target.value })}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={data.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
        />

        <textarea
          rows={4}
          placeholder="Business Address"
          value={data.address}
          onChange={(e) => onChange({ address: e.target.value })}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
        />
      </div>
    </section>
  );
}
