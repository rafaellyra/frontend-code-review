import { httpGet } from '../../../../apps/web/src/shared/api/httpClient';
import type { Author } from '../types/author';

/**
 * Simple search endpoint.
 * Example: GET /api/authors?query=smith
 */
export function searchAuthors(query: string, signal?: AbortSignal) {
    const url = `/api/authors?query=${encodeURIComponent(query)}`;
    return httpGet<Author[]>(url, { signal });
}
