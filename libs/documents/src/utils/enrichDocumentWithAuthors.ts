import type { Author } from '../../../../libs/authors/src/types/author';
import type { Document } from '../types/document';

/**
 * Enriches a document with full author objects.
 */
export function enrichDocumentWithAuthors(
    document: Document,
    authors: Author[],
) {
    return {
        ...document,
        authors,
    };
}
