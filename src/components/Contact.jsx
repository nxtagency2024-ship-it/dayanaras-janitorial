import { BUSINESS } from "../config.js";

export default function Contact({ onQuote }) {
  return (
    <section id="contact" className="section contact">
      <div className="wrap split-wrap">
        <div>
          <p className="eyebrow light">Contact</p>
          <h2 className="h2 light">Let's get your space clean.</h2>
          <p className="lead light">Request a free quote or reach out directly. We are available 24/7.</p>
          <div className="chips"><span>Available 24/7</span><span>Se habla español</span><span>Bay Area wide</span></div>
          <p><button className="btn light" onClick={onQuote}>Get a Free Quote</button></p>
        </div>
        <div className="contact-card">
          <dl>
            <div><dt>Business</dt><dd>{BUSINESS.name}</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a> <span className="ph-tag">PLACEHOLDER</span></dd></div>
            <div><dt>Facebook</dt><dd>{BUSINESS.facebookUrl ? <a href={BUSINESS.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook page</a> : <span>Link coming soon</span>}</dd></div>
            <div><dt>Hours</dt><dd>Available 24/7</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
