import { useEffect, useState } from "react";
import ThemeToggle from "../../shared/components/ThemeToggle";

/**
 * Admin chrome: a persistent sidebar for switching views on desktop,
 * which becomes an off-canvas drawer below 960px. Deliberately a
 * different shape from the citizen portal's top nav — an operator is
 * moving between a handful of dense views all day, not browsing pages —
 * while reading the exact same design tokens.
 */
export default function AdminShell({
  views,
  view,
  onViewChange,
  user,
  onLogout,
  unread = 0,
  inboxOpen,
  onToggleInbox,
  children,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const current = views.find((item) => item.id === view);

  // Escape closes the drawer, matching what every other overlay does.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div className="admin-shell">
      <div className="admin-aurora" aria-hidden="true" />

      <a className="skip-link" href="#admin-main">
        Skip to main content
      </a>

      <aside
        id="admin-sidebar"
        className={`admin-sidebar${menuOpen ? " admin-sidebar--open" : ""}`}
      >
        <div className="admin-sidebar__head">
          <span className="brand">
            <span className="brand__mark" aria-hidden="true">
              🏙
            </span>
            <span className="brand__text">
              SmartCity<span className="brand__sub">City Administration</span>
            </span>
          </span>
        </div>

        <nav className="admin-nav" aria-label="Dashboard views">
          {views.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`admin-nav__item${
                view === item.id ? " admin-nav__item--active" : ""
              }`}
              aria-current={view === item.id ? "page" : undefined}
              onClick={() => {
                onViewChange(item.id);
                setMenuOpen(false);
              }}
            >
              <span className="admin-nav__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="admin-nav__label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="admin-sidebar__foot">
          <span className="admin-user" title={user?.email}>
            <span className="admin-user__avatar" aria-hidden="true">
              {user?.email?.[0]?.toUpperCase() ?? "?"}
            </span>
            <span className="admin-user__email">{user?.email}</span>
          </span>
          <button type="button" className="button button--ghost" onClick={onLogout}>
            Log out
          </button>
        </div>
      </aside>

      {/* Click-away target for the drawer. aria-hidden because the Escape
          handler and the close-on-select above are the accessible paths. */}
      {menuOpen && (
        <div
          className="admin-scrim"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="admin-body">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="admin-sidebar"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="visually-hidden">
              {menuOpen ? "Close navigation" : "Open navigation"}
            </span>
            <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
          </button>

          <span className="admin-topbar__title">
            <span className="admin-topbar__icon" aria-hidden="true">
              {current?.icon}
            </span>
            {current?.label}
          </span>

          <div className="admin-account">
            <ThemeToggle />
            <button
              type="button"
              className="notif-bell"
              aria-expanded={inboxOpen}
              onClick={onToggleInbox}
            >
              🔔
              {unread > 0 && <span className="notif-bell__count">{unread}</span>}
              <span className="visually-hidden">{unread} unread notifications</span>
            </button>
          </div>
        </header>

        <main id="admin-main" className="admin-main">
          {children}
        </main>
      </div>
    </div>
  );
}
