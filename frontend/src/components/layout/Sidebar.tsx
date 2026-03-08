import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Dashboard" },
  { to: "/campaigns", label: "Campaigns" },
  { to: "/assistant", label: "Assistant" },
  { to: "/insights", label: "Insights" },
  { to: "/reports", label: "Reports" },
  { to: "/settings", label: "Settings" },
];

export function Sidebar() {
  return (
    <aside style={{ borderRight: "1px solid #e5e7eb", padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>Media Copilot</h2>
      <nav style={{ display: "grid", gap: 8 }}>
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} style={{ textDecoration: "none" }}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
