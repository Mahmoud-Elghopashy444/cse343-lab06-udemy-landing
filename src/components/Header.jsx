import { useState } from "react";
import { navLinks } from "../data.js";

export default function Header() {
  const [query, setQuery] = useState("");

  return (
    <header className="header">
      <a href="#" className="logo">
        ūdemy
      </a>
      <a href="#" className="nav-link">Explore</a>
      <form className="search" onSubmit={(e) => e.preventDefault()}>
        <span className="search-icon">⌕</span>
        <input
          type="text"
          placeholder="Search for anything"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>
      <nav className="header-links">
        {navLinks.map((link) => (
          <a key={link} href="#" className="nav-link">
            {link}
          </a>
        ))}
      </nav>
      <button className="icon-btn" aria-label="Cart">🛒</button>
      <button className="btn btn-outline">Log in</button>
      <button className="btn btn-dark">Sign up</button>
      <button className="btn btn-outline icon-square" aria-label="Language">🌐</button>
    </header>
  );
}
