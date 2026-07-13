import Link from "next/link";

export function HeroVideo() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Computer repair and hardware showcase background"
      >
        <source src="/assets/bg_vid/repair_computer2.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="eyebrow">Computer Hardware Store</p>
        <h1 id="hero-title">Locust Store keeps your build moving.</h1>
        <p>
          Precision-selected CPUs, GPUs, memory, storage, cases, power supplies,
          laptops, and peripherals with practical guidance from parts desk to
          checkout.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/our-products">
            Shop Products
          </Link>
          <Link className="button button-secondary" href="/our-locations">
            Find Store
          </Link>
        </div>
      </div>

      <div className="hero-status" aria-label="Store highlights">
        <span>Build Fit Check</span>
        <span>Warranty Support</span>
        <span>Fast Pickup</span>
      </div>
    </section>
  );
}
