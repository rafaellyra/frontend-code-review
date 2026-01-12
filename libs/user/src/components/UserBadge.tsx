import type { User } from '../types/user';

export function UserBadge({ user }: { user: User }) {
    const initial = user.displayName.trim().slice(0, 1).toUpperCase();

    return (
        <div style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
          <span aria-hidden="true"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: '#eee',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
              }}
          >
            {initial}
          </span>
            <span style={{ fontSize: 14 }}>{user.displayName}</span>
        </div>
    );
}