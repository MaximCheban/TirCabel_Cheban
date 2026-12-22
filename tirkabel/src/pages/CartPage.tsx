import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { ordersApi } from "../api/api";
import { Trash2 } from "lucide-react";

type CheckoutMode = "guest" | "auth" | null;

export function CartPage() {
  const { items, totalPrice, totalCount, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<CheckoutMode>(null);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [email, setEmail] = useState(user?.email || "");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const submitOrder = async () => {
    if (!name.trim() || !phone.trim()) {
      setMessage("Укажите имя и телефон");
      return;
    }
    if (items.length === 0) return;
    setSubmitting(true);
    setMessage("");
    try {
      const number = `TK-${Date.now().toString().slice(-6)}`;
      await ordersApi.create({
        number,
        customerName: name.trim(),
        customerPhone: phone.trim(),
        customerEmail: email.trim(),
        userId: isAuthenticated ? user?.id : null,
        items: items.map((i) => ({
          productId: i.productId,
          title: i.title,
          price: i.price,
          quantity: i.quantity,
          unit: i.unit,
        })),
        total: totalPrice,
        status: "Новый",
        createdAt: new Date().toISOString(),
        note: note.trim(),
      });
      clearCart();
      setMessage(`Заказ ${number} оформлен. Менеджер свяжется с вами.`);
      setMode(null);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Ошибка оформления");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-semibold text-white">Корзина</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          {totalCount} поз. · {totalPrice.toLocaleString("ru-RU")} ₽
        </p>

        {items.length === 0 ? (
          <div className="mt-12 text-center">
            <p className="text-[var(--text-muted)]">Корзина пуста</p>
            {message && (
              <p className="mt-4 text-sm text-[var(--success)]">{message}</p>
            )}
            <Link
              to="/catalog"
              className="mt-6 inline-block rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)]"
            >
              В каталог
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="space-y-3 lg:col-span-2">
              {items.map((item) => (
                <div
                  key={String(item.productId)}
                  className="flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {item.price.toLocaleString("ru-RU")} ₽ / {item.unit}
                    </p>
                  </div>
                  <div className="flex items-center rounded-lg border border-[var(--border)]">
                    <button
                      type="button"
                      className="px-2 py-1 text-[var(--text-muted)]"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1)
                      }
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center text-sm">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="px-2 py-1 text-[var(--text-muted)]"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                  <p className="w-24 text-right text-sm font-medium text-[var(--accent)]">
                    {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="text-[var(--text-muted)] hover:text-[var(--danger)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
              <h2 className="text-lg font-semibold text-white">
                Оформление заказа
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Итого:{" "}
                <span className="font-semibold text-[var(--accent)]">
                  {totalPrice.toLocaleString("ru-RU")} ₽
                </span>
              </p>

              {mode === null ? (
                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("guest");
                      if (!name) setName("");
                    }}
                    className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-left text-sm hover:border-[var(--accent)]"
                  >
                    <span className="text-[var(--accent)]">📞</span>
                    <span>
                      <span className="block font-medium text-white">
                        Без регистрации
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        Укажите имя и телефон — менеджер свяжется с вами
                      </span>
                    </span>
                  </button>
                  {isAuthenticated ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMode("auth");
                        setName(user?.name || "");
                        setPhone(user?.phone || "");
                        setEmail(user?.email || "");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-left text-sm hover:border-[var(--accent)]"
                    >
                      <span className="text-[var(--accent)]">👤</span>
                      <span>
                        <span className="block font-medium text-white">
                          Как {user?.name}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">
                          Заказ будет привязан к аккаунту
                        </span>
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigate("/login?redirect=/cart")}
                      className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-left text-sm hover:border-[var(--accent)]"
                    >
                      <span className="text-[var(--accent)]">👤</span>
                      <span>
                        <span className="block font-medium text-white">
                          Регистрация / Войти
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">
                          История заказов, личный кабинет
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Имя / организация"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Телефон"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                  />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email (необязательно)"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                  />
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Комментарий к заказу"
                    rows={2}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                  />
                  {message && (
                    <p className="text-xs text-[var(--accent)]">{message}</p>
                  )}
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={submitOrder}
                    className="w-full rounded-xl bg-[var(--accent)] py-2.5 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent-hover)] disabled:opacity-50"
                  >
                    {submitting ? "Отправка…" : "Подтвердить заказ"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode(null)}
                    className="w-full text-xs text-[var(--text-muted)] hover:text-white"
                  >
                    Назад
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
