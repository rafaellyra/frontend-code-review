import { useState } from 'react';

import { useCurrentUser, UserBadge } from '../../../../libs/user/src';
import { AuthorSearch } from '../../../../libs/authors/src';
import type { Author } from '../../../../libs/authors/src';

export function HomePage() {
    const { user, loading, error } = useCurrentUser();
    const [selectedAuthor, setSelectedAuthor] = useState<Author | null>(null);

    return (
        <div style={{ display: 'grid', gap: 24 }}>
            {/* Current user section */}
            <section style={{ display: 'grid', gap: 8 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>Current user</h2>

                {loading ? <div>Loading user…</div> : null}

                {error ? (
                    <div role="alert" style={{ color: '#b00020' }}>
                        Unable to load user
                    </div>
                ) : null}

                {user ? <UserBadge user={user} /> : null}
            </section>

            {/* Author search section */}
            <section style={{ display: 'grid', gap: 8 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>Authors</h2>

                <AuthorSearch onSelectAuthor={setSelectedAuthor} />

                {selectedAuthor ? (
                    <div
                        style={{
                            marginTop: 8,
                            padding: 12,
                            borderRadius: 8,
                            background: '#f7f7f7',
                            fontSize: 14,
                        }}
                    >
                        Selected author: <strong>{selectedAuthor.fullName}</strong>
                    </div>
                ) : null}
            </section>
        </div>
    );
}
