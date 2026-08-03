type Page = 'home' | 'how-to-use';

interface NavBarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const PAGES: { key: Page; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'how-to-use', label: 'How to Use' },
];

/** Top navigation bar with underline-style tab links. */
export default function NavBar({ currentPage, onNavigate }: NavBarProps) {
  return (
    <nav
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        marginBottom: '2rem',
      }}
    >
      <div style={{ display: 'flex', gap: '0.25rem', paddingLeft: '0.25rem' }}>
        {PAGES.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onNavigate(key)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              fontSize: '0.875rem',
              fontWeight: currentPage === key ? 600 : 400,
              color: currentPage === key ? '#FF6C37' : '#64748b',
              borderBottom:
                currentPage === key
                  ? '2px solid #FF6C37'
                  : '2px solid transparent',
              transition: 'color 0.2s, border-color 0.2s',
            }}
            onMouseEnter={(e) => {
              if (currentPage !== key) e.currentTarget.style.color = '#FF6C37';
            }}
            onMouseLeave={(e) => {
              if (currentPage !== key) e.currentTarget.style.color = '#64748b';
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <hr
        style={{
          width: '100%',
          border: 'none',
          borderTop: '1px solid rgba(100,116,139,0.2)',
          margin: 0,
        }}
      />
    </nav>
  );
}
