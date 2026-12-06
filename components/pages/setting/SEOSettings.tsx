
import type { SEOSettingsType } from "@/types/settings";

interface Props {
    data: SEOSettingsType;
    onChange: (data: Partial<SEOSettingsType>) => void;
}

export default function SEOSettings({ data, onChange }: Props) {
    return (
        <section className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold text-gray-900">
                    SEO Settings
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Optimize your website for search engines.
                </p>
            </div>

            <div className="space-y-5">
                <input
                    placeholder="Meta Title"
                    value={data.metaTitle}
                    onChange={(e) => onChange({ metaTitle: e.target.value })}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
                />

                <textarea
                    rows={3}
                    placeholder="Meta Description"
                    value={data.metaDescription}
                    onChange={(e) => onChange({ metaDescription: e.target.value })}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
                />

                <textarea
                    rows={3}
                    placeholder="Meta Keywords"
                    value={data.metaKeywords}
                    onChange={(e) => onChange({ metaKeywords: e.target.value })}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
                />
            </div>
        </section>
    );
}
