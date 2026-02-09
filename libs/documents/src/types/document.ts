export type DocumentId = string;

export type DocumentType = 'article' | 'book' | 'conferencePaper' | 'preprint';

export type Document = {
    id: DocumentId;
    title: string;
    type: DocumentType;
    publicationYear?: number;
    doi?: string;
    isVerified: 'true' | 'false';
    authorIds: string[];
    organizationIds: string[];
};
