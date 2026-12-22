import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "../components/Layout";
import { ProductCard } from "../components/ProductCard";
import { categoriesApi, productsApi } from "../api/api";
import type { Category, Product } from "../api/types";

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");

  const categoryId = searchParams.get("category") || "";
  const q = searchParams.get("q") || "";

  useEffect(() => {
    setLoading(true);
    Promise.all([productsApi.getAll(), categoriesApi.getAll()])
      .then(([p, c]) => {
        setProducts(p);
        setCategories(c);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (categoryId) {
      list = list.filter((p) => String(p.categoryId) === String(categoryId));
    }
    if (q.trim()) {
      const s = q.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(s) ||
          p.category.toLowerCase().includes(s) ||
          (p.specs || "").toLowerCase().includes(s),
      );
    }
    if (onlyInStock) {
      list = list.filter((p) => p.inStock && p.stock > 0);
    }
    const from = parseFloat(priceFrom);
    const to = parseFloat(priceTo);
    if (!Number.isNaN(from)) list = list.filter((p) => p.price >= from);
    if (!Number.isNaN(to)) list = list.filter((p) => p.price <= to);
    return list;
  }, [products, categoryId, q, onlyInStock, priceFrom, priceTo]);

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
          Каталог
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
          Вся продукция
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Показано: {filtered.length} из {products.length}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              next.delete("category");
              setSearchParams(next);
            }}
            className={`rounded-full border px-3 py-1.5 text-xs ${
              !categoryId
                ? "border-[var(--accent)] bg-[var(--accent-dim)] text-[var(--accent)]"
                : "border-[var(--border)] text-[var(--text-muted)]"
            }`}
          >
            Все
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.set("category", String(c.id));
                setSearchParams(next);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs ${
                String(categoryId) === String(c.id)
                  ? "border-[var(--accent)] bg-[var(--accent-dim)] text-[var(--accent)]"
                  : "border-[var(--border)] text-[var(--text-muted)]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-3">
          <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="rounded"
            />
            Только в наличии
          </label>
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            Цена:
            <input
              type="number"
              placeholder="От"
              value={priceFrom}
              onChange={(e) => setPriceFrom(e.target.value)}
              className="w-20 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-white outline-none"
            />
            —
            <input
              type="number"
              placeholder="До"
              value={priceTo}
              onChange={(e) => setPriceTo(e.target.value)}
              className="w-20 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-white outline-none"
            />
          </div>
        </div>

        {loading ? (
          <p className="mt-10 text-center text-sm text-[var(--text-muted)]">
            Загрузка…
          </p>
        ) : filtered.length === 0 ? (
          <p className="mt-10 text-center text-sm text-[var(--text-muted)]">
            Товары не найдены
          </p>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
