export type HttpOptions = {
    signal?: AbortSignal;
    headers?: Record<string, string>;
};

/**
 * Standard API error used across the application.
 * Keeps HTTP concerns out of domain logic.
 */
export class ApiError extends Error {
    readonly status: number;
    readonly url: string;

    constructor(message: string, status: number, url: string) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.url = url;
    }
}


/**
 * Safely parses JSON responses.
 * Falls back gracefully for empty or non-JSON bodies.
 */
// @ts-ignore
async function parseJsonSafely(response: Response): Promise<unknown> {
    const text = await response.text();

    if (!text) {
        return null;
    }

    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
}

/**
 * Base GET helper.
 * Other HTTP verbs can be added following the same pattern.
 */
export async function httpGet<T>(
    url: string,
    options: HttpOptions = {},
): Promise<T> {
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            Accept: 'application/json',
            ...options.headers,
        },
        signal: options.signal,
    });

    if (!response.ok) {
        const body = await parseJsonSafely(response);

        const message =
            typeof body === 'object' &&
            body !== null &&
            'message' in body &&
            typeof (body as any).message === 'string'
                ? (body as any).message
                : `Request failed with status ${response.status}`;

        throw new ApiError(message, response.status, url);
    }

    return (await response.json()) as T;
}
