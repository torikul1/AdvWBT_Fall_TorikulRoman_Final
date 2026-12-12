export interface NavItem {
  label: string;
  href: string;
}

export interface DashboardHeaderProps {
  title: string;
  tagline: string;
  navItems: NavItem[];
  favoritesCount: number;
}

export default function DashboardHeader({
  title,
  tagline,
  navItems,
  favoritesCount,
}: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div>
        <h1 className="header-title">{title}</h1>
        <p className="header-tagline">{tagline}</p>
      </div>

      <div className="header-right">
        <nav aria-label="Main Navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <span className="favorites-pill" aria-live="polite">
          ♥ Favorites: <strong>{favoritesCount}</strong>
        </span>
      </div>
    </header>
  );
}