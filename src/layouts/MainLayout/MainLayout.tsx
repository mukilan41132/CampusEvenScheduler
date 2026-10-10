import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { navMap } from "../../routes/routeMenus";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { ThemeContext } from "../../context/theme";
import Drawer from "@mui/material/Drawer";
import { logoutAuth } from "../../slices/auth/thunk";
import "../../styles/Layouts/Mainlayout.css";
interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
  role?: "ADMIN" | "faculty" | "STUDENT";
}

const prettify = (segment: string) =>
  decodeURIComponent(segment)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

const MainLayout: React.FC<MainLayoutProps> = ({ children, role }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  const pathnames = location.pathname.split("/").filter(Boolean);
  const pageTitle = pathnames.length
    ? prettify(pathnames[pathnames.length - 1])
    : "Dashboard";
  const menusForRole = role ? navMap[role] : [];

  const toggleDrawer = () => setOpen((o) => !o);

  const goTo = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  const handleLogout = async () => {
    await dispatch(logoutAuth());
    navigate("/", { replace: true });
  };

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <div className="shell" data-theme={theme ? "dark" : "light"}>
      {/* ---------- Top bar ---------- */}
      <header className="topbar">
        <button
          type="button"
          className="topbar__icon-btn"
          onClick={toggleDrawer}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <i className="ti ti-menu-2" aria-hidden="true" />
        </button>

        <div className="topbar__heading">
          <nav className="crumbs" aria-label="Breadcrumb">
            <button
              type="button"
              className="crumbs__link"
              onClick={() => navigate("/")}
            >
              Home
            </button>
            {pathnames.map((seg, i) => {
              const to = "/" + pathnames.slice(0, i + 1).join("/");
              const last = i === pathnames.length - 1;
              return (
                <React.Fragment key={to}>
                  <span className="crumbs__sep" aria-hidden="true">
                    /
                  </span>
                  {last ? (
                    <span className="crumbs__current" aria-current="page">
                      {prettify(seg)}
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="crumbs__link"
                      onClick={() => navigate(to)}
                    >
                      {prettify(seg)}
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
          <h1 className="topbar__title">{pageTitle}</h1>
        </div>

        <div className="topbar__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => toggleTheme()}
            role="switch"
            aria-checked={!!theme}
            aria-label="Dark mode"
          >
            <span className="theme-toggle__knob">
              <i
                className={`ti ${theme ? "ti-moon" : "ti-sun"}`}
                aria-hidden="true"
              />
            </span>
          </button>

          <button type="button" className="logout-btn" onClick={handleLogout}>
            <i className="ti ti-logout" aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </header>

      {/* ---------- Side drawer ---------- */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={toggleDrawer}
        PaperProps={{ className: "sidenav-paper" }}
      >
        <aside className="sidenav" data-theme={theme ? "dark" : "light"}>
          <div className="sidenav__brand">
            <div className="sidenav__mark" aria-hidden="true">
              <i className="ti ti-calendar-event" />
            </div>
            <div>
              <div className="sidenav__name">EMS Portal</div>
              <div className="sidenav__tagline">Event Management</div>
            </div>
            <button
              type="button"
              className="sidenav__close"
              onClick={toggleDrawer}
              aria-label="Close menu"
            >
              <i className="ti ti-x" aria-hidden="true" />
            </button>
          </div>

          <nav className="sidenav__nav">
            {menusForRole.map((item, i) => {
              if ("section" in item) {
                return (
                  <div key={`s-${i}`} className="sidenav__section">
                    {item.section}
                  </div>
                );
              }
              const active = item.active ?? isActive(item.path);
              return (
                <button
                  key={item.path ?? i}
                  type="button"
                  className={`sidenav__item${active ? " is-active" : ""}`}
                  onClick={() => goTo(item.path)}
                  aria-current={active ? "page" : undefined}
                >
                  <i
                    className={`ti ti-${item.icon} sidenav__icon`}
                    aria-hidden="true"
                  />
                  <span className="sidenav__label">{item.label}</span>
                  {item.badge && (
                    <span className="sidenav__badge">{item.badge}</span>
                  )}
                </button>
              );
            })}
          </nav>

          {role && (
            <div className="sidenav__footer">
              <div className="sidenav__avatar" aria-hidden="true">
                {String(role).charAt(0).toUpperCase()}
              </div>
              <div className="sidenav__who">
                <span className="sidenav__who-label">Signed in as</span>
                <span className="sidenav__who-role">
                  {prettify(String(role))}
                </span>
              </div>
            </div>
          )}
        </aside>
      </Drawer>

      {/* ---------- Page ---------- */}
      <main className="page">{children}</main>
    </div>
  );
};

export default MainLayout;

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: 200,
    flexShrink: 0,
    background: "#fff",
    borderRight: "0.5px solid #e8e6df",
    display: "flex",
    flexDirection: "column",
    padding: "16px 0",
    minHeight: "100vh",
  },
  logo: {
    padding: "0 16px 16px",
    borderBottom: "0.5px solid #e8e6df",
    marginBottom: 8,
  },
  logoTitle: { fontSize: 14, fontWeight: 500, color: "#1a1a1a" },
  logoSub: { fontSize: 11, color: "#aaa", marginTop: 2 },
  nav: { flex: 1 },
  navSection: {
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "#aaa",
    padding: "12px 16px 4px",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: 9,
    padding: "8px 16px",
    fontSize: 13,
    color: "#666",
    cursor: "pointer",
  },
  navItemActive: {
    color: "#1a1a1a",
    background: "#f5f4f0",
    fontWeight: 500,
  },
  navIcon: { fontSize: 16 },
  navLabel: { flex: 1 },
  navBadge: {
    background: "#FAEEDA",
    color: "#633806",
    fontSize: 10,
    padding: "1px 6px",
    borderRadius: 99,
  },
  roleSwitcher: {
    marginTop: "auto",
    padding: 12,
    borderTop: "0.5px solid #e8e6df",
  },
  roleLabel: {
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "#aaa",
    marginBottom: 8,
  },
  roleBtn: {
    display: "block",
    width: "100%",
    padding: "6px 10px",
    fontSize: 12,
    border: "0.5px solid #e8e6df",
    borderRadius: 8,
    background: "#fff",
    color: "#666",
    cursor: "pointer",
    textAlign: "left",
    marginBottom: 4,
    fontFamily: "inherit",
  },
  roleBtnActive: {
    background: "#f5f4f0",
    color: "#1a1a1a",
    fontWeight: 500,
    borderColor: "#ccc",
  },
};
