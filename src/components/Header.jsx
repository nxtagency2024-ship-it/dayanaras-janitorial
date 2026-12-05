import { useEffect, useState } from "react";

export default function Header({ onQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setMenuOpen(false);
  const quote = () => { close(); onQuote(); };

  return (
    <header className={`site-header ${scrolled ? "solid" : ""}`}>
      <div className="bar">
        <a className="brand" href="#home" aria-label="Dayanara's Janitorial Service home">
  <img
    src={`${import.meta.env.BASE_URL}logos/white-logo.jpg`}
    alt="Dayanara's Janitorial Service"
    className="logo logo-white"
  />
  <img
    src={`${import.meta.env.BASE_URL}logos/black-logo.jpg`}
    alt=""
    aria-hidden="true"
    className="logo logo-black"
  />
</a>
        <button
          className="menu-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
        </button>
        <nav id="site-menu" className={`menu ${menuOpen ? "open" : ""}`} aria-label="Main">
          <a href="#home" onClick={close}>Home</a>
          <a href="#about" onClick={close}>About Us</a>
          <a href="#services" onClick={close}>Services</a>
          <a href="#work" onClick={close}>Our Work</a>
          <a href="#contact" onClick={close}>Contact</a>
          <button className="btn" onClick={quote}>Get a Free Quote</button>
        </nav>
      </div>
    </header>
  );
}
