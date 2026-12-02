import { SERVICES } from "../config.js";

function ServiceCard({ title, text, onQuote }) {
  return (
    <article className="card">
      <div className="ph" role="img" aria-label={`${title} photo placeholder`}>{title}</div>
      <div className="card-body">
        <h3>{title}</h3>
        <p>{text}</p>
        <button className="link-btn" onClick={onQuote}>Request a Quote →</button>
      </div>
    </article>
  );
}

export default function Services({ onQuote }) {
  return (
    <section id="services" className="section tint">
      <div className="wrap">
        <p className="eyebrow">Our Services</p>
        <h2 className="h2">Commercial and residential cleaning.</h2>
        <p className="lead">Choose the category that fits your property. Every service can be tailored when you request a quote.</p>

        <h3 className="sub-h">Commercial Services</h3>
        <div className="grid c3">
          {SERVICES.commercial.map((s) => <ServiceCard key={s.title} {...s} onQuote={onQuote} />)}
        </div>

        <h3 className="sub-h">Residential Services</h3>
        <div className="grid c2">
          {SERVICES.residential.map((s) => <ServiceCard key={s.title} {...s} onQuote={onQuote} />)}
        </div>
      </div>
    </section>
  );
}
