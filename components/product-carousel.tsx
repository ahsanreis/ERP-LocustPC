"use client";

import { useRef } from "react";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/product-card";

type ProductCarouselProps = {
  products: Product[];
};

export function ProductCarousel({ products }: ProductCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null);

  function scrollRail(direction: "previous" | "next") {
    const rail = railRef.current;
    if (!rail) {
      return;
    }

    const distance = Math.min(rail.clientWidth * 0.82, 620);
    rail.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }

  return (
    <div className="carousel-shell">
      <div className="carousel-controls">
        <button
          type="button"
          aria-label="Previous products"
          onClick={() => scrollRail("previous")}
        >
          ←
        </button>
        <button type="button" aria-label="Next products" onClick={() => scrollRail("next")}>
          →
        </button>
      </div>

      <div className="product-rail" ref={railRef}>
        {products.slice(0, 7).map((product) => (
          <ProductCard key={product.id} product={product} compact />
        ))}
      </div>
    </div>
  );
}
