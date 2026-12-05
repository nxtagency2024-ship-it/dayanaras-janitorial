import { useEffect, useRef } from "react";

export default function Hero({ onQuote }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.style.display = "none";
    }
  }, []);

  return (
    <section className="hero" id="home">
      {/* PLACEHOLDER: drop the final video at public/videos/hero.mp4 */}
      <video
        ref={videoRef}
        autoPlay muted loop playsInline preload="metadata"
        poster="/images/hero-poster.jpg"
        aria-hidden="true"
        onError={(e) => (e.currentTarget.style.display = "none")}
      >
        <source src={`${import.meta.env.BASE_URL}videos/hero.mp4`} type="video/mp4" />
      </video>
      <div className="shade" aria-hidden="true" />
      <div className="hero-content">
        <p className="eyebrow light">Bay Area Residential &amp; Commercial Cleaning</p>
        <h1>Professional Cleaning Services You Can Trust.</h1>
        <p className="sub">Creating cleaner, healthier, and more welcoming spaces throughout the Bay Area. Professional residential and commercial cleaning services tailored to your needs.</p>
        <p className="trust">Serving Residential &amp; Commercial Properties Across the Bay Area. Se habla español.</p>
        <div className="ctas">
          <button className="btn light" onClick={onQuote}>Get a Free Quote</button>
          <a className="btn ghost" href="#services">Explore Our Services</a>
        </div>
      </div>
    </section>
  );
}
