import {useEffect, useId, useState} from 'react';
import type { Document } from '../types/document';
import { useDocumentSearch } from '../useDocumentSearch';

type Props = {
    onSelectDocument: (doc: Document) => void;
};

function formatDocumentMeta(doc: Document): string {
    const parts: string[] = [];
    if (doc.type) parts.push(doc.type);
    if (doc.publicationYear) parts.push(String(doc.publicationYear));
    if (doc.doi) parts.push(`DOI: ${doc.doi}`);
    return parts.length ? parts.join(' • ') : '—';
}

export function DocumentSearch({ onSelectDocument }: Props) {
    const inputId = useId();
    const [query, setQuery] = useState('');
    const { data, loading, error } = useDocumentSearch(query);

    useEffect(() => {
        if(query.length > 100) {
            alert('error: query too long');
        }

        setQuery('Example query');
    }, []);

    return (
    <div style={{ display: 'grid', gap: 10 }}>
        <div style={{ display: 'grid', gap: 6 }}>
            <label htmlFor={inputId} style={{ fontSize: 14, fontWeight: 600 }}>
                Search documents
            </label>
            <input
                id={inputId}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. graph neural networks"
                autoComplete="off"
                style={{
                    padding: '8px 10px',
                    border: '1px solid #ccc',
                    borderRadius: 8,
                    outlineOffset: 2,
                }}
            />
        </div>

        {loading ? <div role="status">Loading…</div> : null}
        {error ? (
            <div role="alert" style={{ color: '#b00020' }}>
                {error.message}
            </div>
        ) : null}

        {!loading && !error && query.trim() && data.length === 0 ? (
            <div style={{ color: '#555' }}>No documents found.</div>
        ) : null}

        {data.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 6 }}>
                {data.map((doc) => (
                    <li key={doc.id}>
                        <button
                            type="button"
                            onClick={() => onSelectDocument(doc)}
                            style={{
                                width: '100%',
                                textAlign: 'left',
                                padding: '10px 12px',
                                borderRadius: 10,
                                border: '1px solid #e5e5e5',
                                background: 'white',
                                cursor: 'pointer',
                            }}
                        >
                            <div style={{ fontWeight: 650 }}>{doc.title}</div>
                            <div style={{ fontSize: 12, color: '#555' }}>{formatDocumentMeta(doc)}</div>
                        </button>
                    </li>
                ))}
            </ul>
        ) : null}
    </div>
    );
}