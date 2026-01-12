import { useEffect, useState } from 'react';
import { ApiError } from '../../../../apps/web/src/shared/api/httpClient';
import { searchAuthors } from '../api/authorsApi';
import type { Author } from '../types/author';

type UseAuthorSearchState = {
    data: Author[];
    loading: boolean;
    error: ApiError | null;
};

export function useAuthorSearch(query: string): UseAuthorSearchState {
    const [data, setData] = useState<Author[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);

    useEffect(() => {
        if (!query.trim()) {
            setData([]);
            setLoading(false);
            setError(null);
            return;
        }

        const controller = new AbortController();

        setLoading(true);
        setError(null);

        searchAuthors(query, controller.signal)
            .then((authors) => setData(authors))
            .catch((e) => {
                if (e?.name === 'AbortError') return;
                setError(e as ApiError);
                setData([]);
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [query]);

    return { data, loading, error };
}