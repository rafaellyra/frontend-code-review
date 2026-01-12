import { useEffect, useState } from 'react';
import { ApiError } from '../../../../apps/web/src/shared/api/httpClient';
import { fetchCurrentUser } from '../api/userApi';
import type { User } from '../types/user';

type UseCurrentUserState = {
    user: User | null;
    loading: boolean;
    error: ApiError | null;
};

export function useCurrentUser(): UseCurrentUserState {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<ApiError | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        setLoading(true);
        setError(null);

        fetchCurrentUser(controller.signal)
            .then((u) => setUser(u))
            .catch((e) => {
                if (e?.name === 'AbortError') return; // request was cancelled
                setError(e as ApiError);
                setUser(null);
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, []);

    return { user, loading, error };
}
