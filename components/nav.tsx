import { LINKS, NAV } from '@/lib/content';
import { ThemeToggle } from '@/components/theme-toggle';

export function Nav() {
  return (
    <header>
      <div className="wrap nav-inner">
        <a className="brand" href={NAV.home}>
          {NAV.brand}
        </a>
        <nav aria-label={NAV.mainLabel}>
          {NAV.links.map(({ href, label }) => (
            <a key={href} className="nav-link" href={href}>
              {label}
            </a>
          ))}
          <a
            className="nav-gh"
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {NAV.github}
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M3 9 9 3M4 3h5v5" />
            </svg>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
