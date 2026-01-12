export type UserId = string;

export type UserRole = 'reader' | 'editor' | 'admin';

export type User = {
    id: UserId;
    displayName: string;
    email: string;
    roles: UserRole[];
    organizationId?: string;
};