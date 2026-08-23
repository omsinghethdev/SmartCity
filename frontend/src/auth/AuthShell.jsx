import { Link } from "react-router-dom";
import ThemeToggle from "../shared/components/ThemeToggle";
import "../styles/tokens.css";
import "./auth.css";

const HIGHLIGHTS = [
  {
    icon: "📍",
    title: "Pin it on the map",
    body: "Crews are dispatched to the exact coordinates you drop.",
  },
  {
    icon: "🔎",
    title: "Track it end to end",
    body: "Every report gets a tracking ID and a live status timeline.",
  },
  {
    icon: "🏙",
    title: "See the whole city",
    body: "Check what your neighbours already reported before you file.",
  },
];

/**
 * Shared frame for the login and signup screens: a brand/value panel on
 * wide viewports and the form card on its own below 900px.
 */
export default function AuthShell({ children }) {
  return (
    <div className="auth-page">
      <div className="auth-page__toolbar">
        <ThemeToggle />
      </div>

      <div className="auth-layout">
        <aside className="auth-aside">
          <Link to="/login" className="auth-brand">
            <span className="auth-brand__mark" aria-hidden="true">
              🏙
            </span>
            <span className="auth-brand__text">
              SmartCity
              <span className="auth-brand__sub">Civic Issue Reporting</span>
            </span>
          </Link>

          <p className="auth-aside__lead">
            Report potholes, broken streetlights, overflowing bins and water leaks —
            and follow them through to a fix.
          </p>

          <ul className="auth-highlights">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title} className="auth-highlight">
                <span className="auth-highlight__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <span className="auth-highlight__body">{item.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </aside>

        <main className="auth-card">{children}</main>
      </div>
    </div>
  );
}
