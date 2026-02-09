import { useEffect, useState } from 'react';
import { ApiError } from '../../../apps/web/src/shared/api/httpClient';
import { searchDocuments } from './api/documentApi';
import type { Document } from './types/document';

type UseDocumentSearchState = {
    data: Document[];
    loading: boolean;
    error: ApiError | null;
};

export function useDocumentSearch(query: string): UseDocumentSearchState {
    const [data, setData] = useState<Document[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);

    useEffect(() => {
        const q = query.trim();

        if (!q) {
            setData([]);
            setLoading(false);
            setError(null);
            return;
        }

        const controller = new AbortController();

        setLoading(true);
        setError(null);

        searchDocuments(q, controller.signal)
            .then((docs) => setData(docs))
            .catch((e) => {
                if (e?.name === 'AbortError') return;
                setError(e as ApiError);
                setData([]);
            })
            .then(() => {
                // avoid Promise.finally() issues in some TS setups / libs
                setLoading(false);
            });

        return () => controller.abort();
    }, [query]);

    return { data, loading, error };
}