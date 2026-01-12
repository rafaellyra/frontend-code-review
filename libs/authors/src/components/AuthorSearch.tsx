import { useId, useState } from 'react';
import type { Author } from '../types/author';
import { useAuthorSearch } from '../hooks/useAuthorSearch';

type Props = {
    onSelectAuthor: (author: Author) => void;
};

export function AuthorSearch({ onSelectAuthor }: Props) {
    const inputId = useId();
    const [query, setQuery] = useState('');
    const { data, loading, error } = useAuthorSearch(query);

    return (
        <div style={{ display: 'grid', gap: 10 }}>
            <div style={{ display: 'grid', gap: 6 }}>
                <label htmlFor={inputId} style={{ fontSize: 14, fontWeight: 600 }}>
                    Search authors
                </label>
                <input
                    id={inputId}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Jane Smith"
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
                <div style={{ color: '#555' }}>No authors found.</div>
            ) : null}

            {data.length > 0 ? (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 6 }}>
                    {data.map((author) => (
                        <li key={author.id}>
                            <button
                                type="button"
                                onClick={() => onSelectAuthor(author)}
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
                                <div style={{ fontWeight: 650 }}>{author.fullName}</div>
                                <div style={{ fontSize: 12, color: '#555' }}>
                                    {author.orcid ? `ORCID: ${author.orcid}` : 'ORCID: —'}
                                    {typeof author.documentCount === 'number'
                                        ? ` • Documents: ${author.documentCount}`
                                        : null}
                                </div>
                            </button>
                        </li>
                    ))}
                </ul>
            ) : null}
        </div>
    );
}