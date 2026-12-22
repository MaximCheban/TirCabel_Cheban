import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [isRegister, setIsRegister] = useState(params.get("mode") === "register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const redirect = params.get("redirect") || "/";

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      if (isRegister) {
        if (!name.trim()) {
          setError("Укажите имя");
          return;
        }
        await register({ email, password, name, phone });
        setMessage("Регистрация успешна");
        navigate(redirect);
      } else {
        await login(email, password);
        setMessage("Вход выполнен");
        // Admin goes to panel unless explicit redirect
        const after =
          email.toLowerCase() === "admin@tirkabel.local" && !params.get("redirect")
            ? "/admin"
            : redirect;
        navigate(after);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)]">
      <div className="px-6 pt-6">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--bg)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
            </svg>
          </span>
          <span className="text-sm font-bold tracking-wide text-white">
            ТИРКАБЕЛЬ
          </span>
        </Link>
      </div>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-[420px] rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-8 shadow-xl">
          <h1 className="text-2xl font-semibold text-white">
            {isRegister ? "Регистрация" : "Вход"}
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            {isRegister
              ? "Создайте аккаунт для оформления заказов."
              : "Демо-авторизация (данные в json-server / localStorage)."}
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-3">
            {isRegister && (
              <>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Имя"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Телефон"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                />
              </>
            )}
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            />
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Пароль"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            />

            {error && (
              <p className="text-xs text-[var(--danger)]">{error}</p>
            )}
            {message && (
              <p className="text-xs text-[var(--success)]">{message}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[var(--accent)] py-2.5 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent-hover)] disabled:opacity-50"
            >
              {loading
                ? "…"
                : isRegister
                  ? "Зарегистрироваться"
                  : "Войти"}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-[var(--text-muted)]">
            {isRegister ? "Уже есть аккаунт?" : "Нет аккаунта?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
                setMessage("");
              }}
              className="text-[var(--accent)] hover:underline"
            >
              {isRegister ? "Войти" : "Регистрация"}
            </button>
          </p>

          <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-xs text-[var(--text-muted)]">
            <p className="font-medium text-white">Тестовые аккаунты</p>
            <p className="mt-1">
              Админ: admin@tirkabel.local / Admin2026!
            </p>
            <p>Пользователь: user@example.com / User123!</p>
          </div>
        </div>
      </main>
    </div>
  );
}
