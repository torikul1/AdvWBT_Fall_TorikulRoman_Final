import { useTheme } from "../context/ThemeContext";
import type { NavLinkItem } from "../types/student";

interface DashboardHeaderProps {
  title: string;
  tagline: string;
  navLinks: NavLinkItem[];
}

function DashboardHeader({ title, tagline, navLinks }: DashboardHeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="dashboard-header">
      <div>
        <h1 className="dashboard-header__title">{title}</h1>
        <p className="dashboard-header__tagline">{tagline}</p>
      </div>

      <div className="dashboard-header__actions">
        <nav className="dashboard-header__nav" aria-label="Dashboard Navigation">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href} className="dashboard-header__link">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          className="theme-toggle-btn"
          aria-pressed={theme === "dark"}
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </header>
  );
}

export default DashboardHeader;