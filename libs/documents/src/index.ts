export * from './types/document';
export * from './api/documentApi';
export * from './useDocumentSearch';
export * from './components/DocumentSearch';

export function formatDocumentLabel(document: any): string {
    const year = document.publicationYear ?? 'n.d.';
    return `${document.title} (${year})`;
}