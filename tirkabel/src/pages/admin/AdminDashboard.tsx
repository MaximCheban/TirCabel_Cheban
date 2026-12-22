import { useEffect, useState } from "react";
import {
  articlesApi,
  categoriesApi,
  ordersApi,
  productsApi,
  usersApi,
} from "../../api/api";
import type { Order, Product } from "../../api/types";
import { Link } from "react-router-dom";

export function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [catCount, setCatCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [articleCount, setArticleCount] = useState(0);

  useEffect(() => {
    productsApi.getAll().then(setProducts).catch(console.error);
    ordersApi.getAll().then(setOrders).catch(console.error);
    categoriesApi.getAll().then((c) => setCatCount(c.length)).catch(console.error);
    usersApi.getAll().then((u) => setUserCount(u.length)).catch(console.error);
    articlesApi.getAll().then((a) => setArticleCount(a.length)).catch(console.error);
  }, []);

  const byCategory = products.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const recent = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  const cards = [
    { label: "Товаров", value: products.length, to: "/admin/products" },
    { label: "Категорий", value: catCount, to: "/admin/categories" },
    { label: "Заказов", value: orders.length, to: "/admin/orders" },
    { label: "Клиентов", value: userCount, to: "/admin/users" },
    { label: "Статей", value: articleCount, to: "/admin/articles" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        Обзор парка продукции и заказов
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.to}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 transition hover:border-[var(--accent)]/40"
          >
            <p className="text-xs text-[var(--text-muted)]">{c.label}</p>
            <p className="mt-2 text-2xl font-bold text-white">{c.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
          <h2 className="text-sm font-semibold text-white">
            Товары по категориям
          </h2>
          <ul className="mt-4 space-y-3">
            {Object.entries(byCategory).map(([name, count]) => (
              <li key={name}>
                <div className="flex justify-between text-xs">
                  <span className="text-[var(--text-muted)]">{name}</span>
                  <span className="text-white">{count}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{
                      width: `${products.length ? (count / products.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">
              Последние заказы
            </h2>
            <Link
              to="/admin/orders"
              className="text-xs text-[var(--accent)] hover:underline"
            >
              Все заказы
            </Link>
          </div>
          <ul className="mt-4 space-y-3">
            {recent.map((o) => (
              <li
                key={o.id}
                className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2 last:border-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm text-white">{o.number}</p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {o.customerName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[var(--accent)]">
                    {o.total.toLocaleString("ru-RU")} ₽
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{o.status}</p>
                </div>
              </li>
            ))}
            {recent.length === 0 && (
              <p className="text-xs text-[var(--text-muted)]">Заказов пока нет</p>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
