import { BUSINESS } from "../config.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-row">
        <div>
          <strong>DAYANARA'S JANITORIAL SERVICE</strong><br />
          <span>Se habla español · Bay Area residential &amp; commercial cleaning</span>
        </div>
        <nav aria-label="Footer">
          <a href="#about">About Us</a><a href="#services">Services</a><a href="#contact">Contact</a>
          <a href={`mailto:${BUSINESS.email}`}>Email</a>
        </nav>
        <div className="copy">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          <br />
          Website by <a href="https://nxtagency.net" target="_blank" rel="noopener noreferrer" className="agency-link">NXTAgency</a>
        </div>
      </div>
    </footer>
  );
}
