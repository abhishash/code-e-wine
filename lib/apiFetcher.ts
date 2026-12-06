import { ApiFetcherOptions } from "@/types/api";

const BASE_URL = process.env.API_URL;

export async function apiFetcher<T>(
    endpoint: string,
    options: ApiFetcherOptions = {}
): Promise<T> {
    if (!BASE_URL) {
        throw new Error("API_BASE_URL is not configured");
    }

    const { params, headers, ...fetchOptions } = options;

    // Create URL
    const url = new URL(
        `${BASE_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`
    );

    // Handle query parameters
    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
                url.searchParams.set(key, String(value));
            }
        });
    }

    // Fetch API
    const response = await fetch(url.toString(), {
        ...fetchOptions,
        headers: {
            "Content-Type": "application/json",
            ...headers,
        },
        cache: fetchOptions.cache ?? "no-store",
    });


    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || `API Error: ${response.status}`
        );
    }

    return data as T;
}
