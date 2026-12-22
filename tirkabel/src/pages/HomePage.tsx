import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "../components/Layout";
import { ProductCard } from "../components/ProductCard";
import { articlesApi, categoriesApi, productsApi } from "../api/api";
import type { Article, Category, Product } from "../api/types";
import { ArrowRight } from "lucide-react";

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    productsApi.getAll().then(setProducts).catch(console.error);
    categoriesApi.getAll().then(setCategories).catch(console.error);
    articlesApi.getAll().then(setArticles).catch(console.error);
  }, []);

  const featured = products.slice(0, 4);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-16">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
              ООО ОК 01-ОК 09 «Тиркабель» · 2026
            </p>
            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Электротовары
              <br />
              для монтажа и дома
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              Кабель, щитовое оборудование и светотехника. Каталог с ценами,
              корзина и оформление заказа — для гостей и зарегистрированных
              клиентов.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent-hover)]"
              >
                Перейти в каталог
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/news"
                className="inline-flex items-center rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm text-white hover:border-[var(--accent)]"
              >
                Новости компании
              </Link>
            </div>
          </div>
          <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-[var(--bg-elevated)] p-4">
                <p className="text-2xl font-bold text-[var(--accent)]">
                  {products.length}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">Товаров</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-elevated)] p-4">
                <p className="text-2xl font-bold text-white">
                  {categories.length}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">Категорий</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-elevated)] p-4">
                <p className="text-2xl font-bold text-white">
                  {articles.length}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">Новостей</p>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-[var(--text-muted)]">
              Кабель · Автоматы · LED · Гофра
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="mb-6 text-xl font-semibold text-white">Категории</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/catalog?category=${c.id}`}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 transition hover:border-[var(--accent)]/50"
            >
              <p className="text-sm font-medium text-white">{c.name}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Смотреть товары →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Популярные товары</h2>
          <Link
            to="/catalog"
            className="text-sm text-[var(--accent)] hover:underline"
          >
            Весь каталог
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* News teaser */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-card)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Новости</h2>
            <Link
              to="/news"
              className="text-sm text-[var(--accent)] hover:underline"
            >
              Все новости
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <Link
                key={a.id}
                to={`/news/${a.id}`}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 transition hover:border-[var(--accent)]/40"
              >
                <p className="text-xs text-[var(--text-muted)]">
                  {a.publishedAt}
                </p>
                <h3 className="mt-2 line-clamp-2 text-sm font-medium text-white">
                  {a.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[var(--text-muted)]">
                  {a.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
