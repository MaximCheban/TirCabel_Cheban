import { useEffect, useState } from "react";
import { ordersApi } from "../../api/api";
import type { Order, OrderStatus } from "../../api/types";

const STATUSES: OrderStatus[] = [
  "Новый",
  "Подтверждён",
  "В сборке",
  "Выполнен",
  "Отменён",
];

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);

  const load = () => ordersApi.getAll().then(setOrders).catch(console.error);
  useEffect(() => {
    load();
  }, []);

  const setStatus = async (id: string | number, status: OrderStatus) => {
    await ordersApi.update(id, { status });
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">Заказы</h1>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        Статусы: Новый → Подтверждён → В сборке → Выполнен / Отменён
      </p>

      <div className="mt-6 space-y-4">
        {orders
          .slice()
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          )
          .map((o) => (
            <div
              key={o.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {o.number}{" "}
                    <span className="font-normal text-[var(--text-muted)]">
                      · {new Date(o.createdAt).toLocaleString("ru-RU")}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {o.customerName} · {o.customerPhone}
                    {o.customerEmail ? ` · ${o.customerEmail}` : ""}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-[var(--accent)]">
                    {o.total.toLocaleString("ru-RU")} ₽
                  </p>
                  <select
                    value={o.status}
                    onChange={(e) =>
                      setStatus(o.id, e.target.value as OrderStatus)
                    }
                    className="mt-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <ul className="mt-3 space-y-1 border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
                {o.items.map((it, idx) => (
                  <li key={idx}>
                    {it.title} × {it.quantity} {it.unit} —{" "}
                    {(it.price * it.quantity).toLocaleString("ru-RU")} ₽
                  </li>
                ))}
              </ul>
              {o.note && (
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  Комментарий: {o.note}
                </p>
              )}
            </div>
          ))}
        {orders.length === 0 && (
          <p className="text-sm text-[var(--text-muted)]">Заказов нет</p>
        )}
      </div>
    </div>
  );
}
