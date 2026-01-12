import { httpGet } from '../../../../apps/web/src/shared/api/httpClient';
import type { User } from '../types/user';

/**
 * Fetches the currently authenticated user.
 * In real deployments this is typically auth-protected.
 */
export function fetchCurrentUser(signal?: AbortSignal) {
    return httpGet<User>('/api/me', { signal });
}