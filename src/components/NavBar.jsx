import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const MODES = [
  { icon: "☀", label: "Morning" },
  { icon: "⌥", label: "Evening" },
  { icon: "☾", label: "Night" },
];

const NAV_LINKS = [
  { label: "Philosophy", to: "/philosophy" },
  { label: "The Estates", to: "/estates" },
  { label: "Amenities", to: "/amenities" },
  { label: "Location", to: "/location" },
  { label: "Legacy", to: "/legacy" },
];

const GateIcon = () => (
  <svg width="40" height="40" viewBox="0 0 42 42" fill="none">
    <circle cx="21" cy="21" r="20" stroke="#C9A84C" strokeWidth="1" />
    <rect x="8" y="22" width="26" height="12" fill="none" stroke="#C9A84C" strokeWidth="1" />
    <rect x="14" y="16" width="5" height="18" fill="none" stroke="#C9A84C" strokeWidth="1" />
    <rect x="23" y="16" width="5" height="18" fill="none" stroke="#C9A84C" strokeWidth="1" />
    <path d="M14 16 Q16.5 11 19.5 16" stroke="#C9A84C" strokeWidth="1" fill="none" />
    <path d="M23 16 Q25.5 11 28 16" stroke="#C9A84C" strokeWidth="1" fill="none" />
    <circle cx="21" cy="10" r="2" stroke="#C9A84C" strokeWidth="1" fill="#C9A84C" opacity="0.6" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMode, setActiveMode] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 48px; height: 68px;
          backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(201,168,76,0.12);
          transition: background 0.4s;
        }
        .navbar.scrolled { background: rgba(5,5,5,0.97); }
        .navbar.top      { background: rgba(10,10,10,0.85); }

        .nav-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
        .nav-logo-text {
          font-family: 'Cinzel', serif; font-size: 13px;
          letter-spacing: 0.28em; color: #C9A84C; font-weight: 400;
        }

        .nav-center {
          position: absolute; left: 50%; transform: translateX(-50%);
          display: flex; align-items: center;
          background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.28);
          border-radius: 999px; padding: 4px 6px; gap: 2px;
        }
        .mode-btn {
          width: 32px; height: 32px; border-radius: 50%; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          background: transparent; color: #C9A84C; font-size: 14px;
          transition: background 0.25s, color 0.25s;
        }
        .mode-btn.active { background: #C9A84C; color: #0D0D0D; }

        .nav-list { display: flex; align-items: center; gap: 28px; list-style: none; }
        .nav-list a {
          font-family: 'Cinzel', serif; font-size: 10px; letter-spacing: 0.18em;
          color: rgba(245,240,232,0.65); text-decoration: none; text-transform: uppercase;
          transition: color 0.25s; white-space: nowrap;
        }
        .nav-list a:hover, .nav-list a.active-link { color: #C9A84C; }

        .nav-cta {
          font-family: 'Cinzel', serif !important; font-size: 10px !important;
          letter-spacing: 0.18em !important; color: #C9A84C !important;
          border: 1px solid rgba(201,168,76,0.4); padding: 7px 16px; border-radius: 2px;
          transition: background 0.25s, color 0.25s !important; white-space: nowrap;
        }
        .nav-cta:hover { background: #C9A84C; color: #0D0D0D !important; }
        .nav-cta.active-link { background: rgba(201,168,76,0.15); }

        .hamburger {
          display: none; flex-direction: column; gap: 5px;
          cursor: pointer; background: none; border: none; padding: 4px;
        }
        .hamburger span { display: block; width: 24px; height: 1px; background: #C9A84C; transition: all 0.3s; }

        .mobile-menu {
          display: none; position: fixed; top: 68px; left: 0; right: 0;
          background: rgba(5,5,5,0.98); backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(201,168,76,0.15);
          padding: 24px 32px 32px; z-index: 199; flex-direction: column; gap: 4px;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a {
          font-family: 'Cinzel', serif; font-size: 12px; letter-spacing: 0.2em;
          color: rgba(245,240,232,0.7); text-decoration: none; text-transform: uppercase;
          padding: 12px 0; border-bottom: 1px solid rgba(201,168,76,0.1); transition: color 0.2s;
        }
        .mobile-menu a:hover { color: #C9A84C; }

        @media (max-width: 900px) {
          .navbar { padding: 0 24px; }
          .nav-list { display: none; }
          .nav-center { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>

      <header className={`navbar ${scrolled ? "scrolled" : "top"}`}>
        <NavLink className="nav-logo" to="/">
          <GateIcon />
          <span className="nav-logo-text">ARCHAGE</span>
        </NavLink>

        <div className="nav-center">
          {MODES.map((m, i) => (
            <button key={m.label} className={`mode-btn ${activeMode === i ? "active" : ""}`} title={m.label} onClick={() => setActiveMode(i)}>
              {m.icon}
            </button>
          ))}
        </div>

        <nav>
          <ul className="nav-list">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} className={({ isActive }) => isActive ? "active-link" : ""}>
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/private-access" className={({ isActive }) => isActive ? "nav-cta active-link" : "nav-cta"}>
                Private Access
              </NavLink>
            </li>
          </ul>
        </nav>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} onClick={() => setMenuOpen(false)}>{l.label}</NavLink>
        ))}
        <NavLink to="/private-access" onClick={() => setMenuOpen(false)}>Private Access</NavLink>
      </div>
    </>
  );
}