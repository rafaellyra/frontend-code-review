import type { ReactNode } from 'react';

/**
 * App is the root component of the web application.
 *
 * Responsibilities:
 * - Compose high-level application structure
 * - Wire global providers (auth, feature flags, i18n, etc.)
 * - Stay free of domain-specific logic
 */
export function App({ children }: { children?: ReactNode }) {
    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                fontFamily:
                    'system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
            }}
        >
            <header
                style={{
                    padding: '12px 16px',
                    borderBottom: '1px solid #e5e5e5',
                    fontWeight: 600,
                }}
            >
                Research Platform
            </header>

            <main
                style={{
                    flex: 1,
                    padding: 16,
                    maxWidth: 1200,
                    margin: '0 auto',
                    width: '100%',
                }}
            >
                {children ?? (
                    <div style={{ color: '#555' }}>
                        App shell ready. Add pages here.
                    </div>
                )}
            </main>
        </div>
    );
}
