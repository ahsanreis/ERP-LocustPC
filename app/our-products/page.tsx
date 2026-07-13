import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/api";

export const metadata = {
  title: "Our Products | Locust Store",
  description: "Browse Locust Store computer hardware products and categories.",
};

export default async function OurProductsPage() {
  const products = await getProducts();
  const categories = Array.from(new Set(products.map((product) => product.category)));

  return (
    <div className="page-shell">
      <section className="page-hero">
        <p className="eyebrow">Our Products</p>
        <h1>Parts for clean builds, stable upgrades, and daily repairs.</h1>
        <p>
          Browse a practical catalog prepared for Laravel-backed inventory,
          pricing, categories, and availability.
        </p>
      </section>

      <section className="catalog-toolbar" aria-label="Product categories">
        {categories.map((category) => (
          <span key={category}>{category}</span>
        ))}
      </section>

      <section className="product-grid" aria-label="Product catalog">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  );
}
