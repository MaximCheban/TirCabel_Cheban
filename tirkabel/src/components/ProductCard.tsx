import { Link } from "react-router-dom";
import type { Product } from "../api/types";
import { useCart } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";

function formatPrice(price: number) {
  return price.toLocaleString("ru-RU", {
    minimumFractionDigits: price % 1 ? 1 : 0,
    maximumFractionDigits: 2,
  });
}

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] transition hover:border-[var(--accent)]/50">
      <Link to={`/product/${product.id}`} className="block aspect-[4/3] bg-[var(--bg-elevated)]">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain p-4 transition group-hover:scale-[1.02]"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[var(--text-muted)]">
            Нет фото
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-[var(--text-muted)]">{product.category}</p>
        <Link
          to={`/product/${product.id}`}
          className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-white hover:text-[var(--text-muted)]"
        >
          {product.title}
        </Link>
        {product.specs && (
          <p className="mt-1 line-clamp-2 text-xs text-[var(--text-muted)]">
            {product.specs}
          </p>
        )}
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <p className="text-lg font-semibold text-[var(--accent)]">
              {formatPrice(product.price)}{" "}
              <span className="text-xs font-normal text-[var(--text-muted)]">
                ₽ / {product.unit}
              </span>
            </p>
            <p
              className={`text-xs ${product.inStock && product.stock > 0 ? "text-[var(--success)]" : "text-[var(--danger)]"}`}
            >
              {product.inStock && product.stock > 0
                ? `В наличии: ${product.stock} ${product.unit}`
                : "Нет в наличии"}
            </p>
          </div>
          <button
            type="button"
            disabled={!product.inStock || product.stock < 1}
            onClick={() => addToCart(product, 1)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--bg)] transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            title="В корзину"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
