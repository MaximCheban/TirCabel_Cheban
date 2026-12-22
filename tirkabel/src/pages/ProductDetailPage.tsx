import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Layout } from "../components/Layout";
import { productsApi } from "../api/api";
import type { Product } from "../api/types";
import { useCart } from "../context/CartContext";

export function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) return;
    productsApi
      .getById(id)
      .then(setProduct)
      .catch(() => setError("Товар не найден"));
  }, [id]);

  if (error) {
    return (
      <Layout>
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <p className="text-[var(--text-muted)]">{error}</p>
          <Link to="/catalog" className="mt-4 inline-block text-[var(--accent)]">
            В каталог
          </Link>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <p className="py-16 text-center text-sm text-[var(--text-muted)]">
          Загрузка…
        </p>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <nav className="mb-6 text-xs text-[var(--text-muted)]">
          <Link to="/" className="hover:text-[var(--accent)]">
            Главная
          </Link>
          {" / "}
          <Link to="/catalog" className="hover:text-[var(--accent)]">
            Каталог
          </Link>
          {" / "}
          <span className="text-white">{product.title}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex aspect-square items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-8">
            {product.image ? (
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <span className="text-[var(--text-muted)]">Нет фото</span>
            )}
          </div>

          <div>
            <p className="text-xs text-[var(--text-muted)]">{product.category}</p>
            <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              {product.title}
            </h1>
            <p className="mt-4 text-3xl font-bold text-[var(--accent)]">
              {product.price.toLocaleString("ru-RU")} ₽
              <span className="ml-2 text-sm font-normal text-[var(--text-muted)]">
                / {product.unit}
              </span>
            </p>
            <p
              className={`mt-2 text-sm ${product.inStock && product.stock > 0 ? "text-[var(--success)]" : "text-[var(--danger)]"}`}
            >
              {product.inStock && product.stock > 0
                ? `В наличии: ${product.stock} ${product.unit}`
                : "Нет в наличии"}
            </p>

            {product.specs && (
              <p className="mt-4 text-sm text-[var(--text-muted)]">
                <span className="text-white">Характеристики: </span>
                {product.specs}
              </p>
            )}
            {product.description && (
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {product.description}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-xl border border-[var(--border)]">
                <button
                  type="button"
                  className="px-3 py-2 text-[var(--text-muted)] hover:text-white"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span className="min-w-10 text-center text-sm">{qty}</span>
                <button
                  type="button"
                  className="px-3 py-2 text-[var(--text-muted)] hover:text-white"
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                disabled={!product.inStock || product.stock < 1}
                onClick={() => addToCart(product, qty)}
                className="rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent-hover)] disabled:opacity-40"
              >
                В корзину
              </button>
              <Link
                to="/cart"
                className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm text-white hover:border-[var(--accent)]"
              >
                Перейти в корзину
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
