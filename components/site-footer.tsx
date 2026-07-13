import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="eyebrow">Locust Store</p>
          <h2>Hardware retail with build-desk discipline.</h2>
          <p>
            Components, ready systems, service checks, and upgrade planning for
            customers who need parts that actually fit the job.
          </p>
        </div>

        <div>
          <p className="footer-heading">Navigate</p>
          <Link href="/">Home</Link>
          <Link href="/our-products">Our Products</Link>
          <Link href="/our-locations">Our Location</Link>
          <Link href="/login">Login</Link>
        </div>

        <div>
          <p className="footer-heading">Contact</p>
          <span>+62 21 7788 4010</span>
          <span>sales@locuststore.test</span>
          <span>Jakarta, Indonesia</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Locust Store.</span>
        <span>Parts. Builds. Service.</span>
      </div>
    </footer>
  );
}
