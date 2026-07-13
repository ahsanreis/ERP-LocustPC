import Link from "next/link";
import { HeroVideo } from "@/components/hero-video";
import { LocationCard } from "@/components/location-card";
import { LocationMap } from "@/components/location-map";
import { ProductCarousel } from "@/components/product-carousel";
import { getLocations, getProducts } from "@/lib/api";

const reasons = [
  {
    title: "Compatibility first",
    text: "Every recommendation starts with socket, clearance, wattage, and workload fit.",
  },
  {
    title: "Bench-tested confidence",
    text: "Critical parts are checked for practical stability before they reach your counter.",
  },
  {
    title: "Fast pickup workflow",
    text: "Popular components are grouped for quick upgrades, repairs, and office refreshes.",
  },
];

export default async function Home() {
  const [products, locations] = await Promise.all([getProducts(), getLocations()]);
  const featuredLocation = locations[0];

  return (
    <>
      <HeroVideo />

      <section className="section section-why" aria-labelledby="why-title">
        <div className="section-heading">
          <p className="eyebrow">Why Us</p>
          <h2 id="why-title">Hardware decisions with fewer expensive surprises.</h2>
          <p>
            Locust Store is built for buyers who want practical recommendations,
            reliable parts, and clear next steps after the sale.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason, index) => (
            <article key={reason.title} className="why-card">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-products" aria-labelledby="featured-products-title">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">Our Products</p>
            <h2 id="featured-products-title">Core parts for serious everyday builds.</h2>
          </div>
          <Link className="text-link" href="/our-products">
            View catalog
          </Link>
        </div>
        <ProductCarousel products={products} />
      </section>

      <section className="section section-location" aria-labelledby="location-title">
        <div className="section-heading">
          <p className="eyebrow">Our Location</p>
          <h2 id="location-title">Visit the desk, inspect the part, leave ready.</h2>
        </div>
        <div className="location-layout">
          <LocationCard location={featuredLocation} />
          <LocationMap location={featuredLocation} />
        </div>
      </section>
    </>
  );
}
