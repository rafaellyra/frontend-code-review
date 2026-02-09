import { httpGet } from '../../../../apps/web/src/shared/api/httpClient';
import type { Document } from '../types/document';

/**
 * Search documents by free text.
 * Example: GET /api/documents?query=graph%20neural%20networks
 */
export function searchDocuments(query: string, signal?: AbortSignal) {
    const url = `/api/documents?query=${encodeURIComponent(query)}`;
    return httpGet<Document[]>(url, { signal });
}
