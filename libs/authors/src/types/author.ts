export type AuthorId = string;

export type Author = {
    id: AuthorId;
    fullName: string;
    orcid?: string;
    organizationIds: string[];
    documentCount?: number;
};