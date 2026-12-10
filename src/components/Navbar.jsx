import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar({ favoritesCount }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container">
        <NavLink to="/" className="logo" onClick={close}>YORO</NavLink>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-links" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
        <div id="nav-links" className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/movies" onClick={close}>Movies</NavLink>
          <NavLink to="/favorites" onClick={close}>
            Favorites
            {favoritesCount > 0 && <span className="nav-badge">{favoritesCount}</span>}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
