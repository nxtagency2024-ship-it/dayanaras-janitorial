import { BUSINESS } from "../config.js";

export default function MobileBar({ onQuote }) {
  return (
    <div className="mobile-bar" role="region" aria-label="Quick contact">
      <a href={`tel:${BUSINESS.phoneTel}`}>Call</a>
      <button className="q" onClick={onQuote}>Get a Quote</button>
      <a href={`mailto:${BUSINESS.email}`}>Email</a>
    </div>
  );
}
