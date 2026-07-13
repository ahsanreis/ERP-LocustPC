import Image from "next/image";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
  compact?: boolean;
};

export function ProductCard({ product, compact = false }: ProductCardProps) {
  return (
    <article className={compact ? "product-card product-card-compact" : "product-card"}>
      <div className="product-image-wrap">
        <Image src={product.image} alt={product.name} placeholder="blur" />
        <span>{product.badge}</span>
      </div>
      <div className="product-card-body">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-meta">
          <strong>{product.price}</strong>
          <span>{product.specs[0]}</span>
        </div>
      </div>
    </article>
  );
}
