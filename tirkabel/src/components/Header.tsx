import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  Search,
  LogOut,
  Shield,
  Store,
  LayoutGrid,
  Newspaper,
  Home,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1.5 text-[11px] transition ${
    isActive
      ? "text-white"
      : "text-[var(--text-muted)] hover:text-white"
  }`;

export function Header() {
  const { user, isAdmin, logout, isAuthenticated } = useAuth();
  const { totalCount } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-2.5 sm:px-6">
        {/* Logo — gold accent only here */}
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--bg)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
            </svg>
          </span>
          <span className="text-sm font-bold tracking-wide text-white">
            ТИРКАБЕЛЬ
          </span>
        </Link>

        {/* Icon nav */}
        <nav className="hidden items-center gap-0.5 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="h-4 w-4" />
            Главная
          </NavLink>
          <NavLink to="/catalog" className={navLinkClass}>
            <LayoutGrid className="h-4 w-4" />
            Каталог
          </NavLink>
          <NavLink to="/stores" className={navLinkClass}>
            <Store className="h-4 w-4" />
            Магазины
          </NavLink>
          <NavLink to="/news" className={navLinkClass}>
            <Newspaper className="h-4 w-4" />
            Новости
          </NavLink>
        </nav>

        {/* Search */}
        <form
          onSubmit={onSearch}
          className="order-last w-full flex-1 basis-full sm:order-none sm:basis-auto sm:max-w-xs"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск товаров..."
              className="w-full rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] py-2 pl-9 pr-3 text-sm text-white placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]"
            />
          </div>
        </form>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-1.5">
          <Link
            to="/cart"
            className="relative flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1.5 text-[11px] text-[var(--text-muted)] hover:text-white"
          >
            <ShoppingCart className="h-4 w-4" />
            Корзина
            {totalCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[9px] font-bold text-[var(--bg)]">
                {totalCount}
              </span>
            )}
          </Link>

          <NavLink
            to="/news"
            className={({ isActive }) =>
              `${navLinkClass({ isActive })} md:hidden`
            }
          >
            <Newspaper className="h-4 w-4" />
            Новости
          </NavLink>

          {isAdmin && (
            <Link
              to="/admin"
              className="flex flex-col items-center gap-0.5 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-dim)] px-2.5 py-1.5 text-[11px] text-[var(--accent)]"
            >
              <Shield className="h-4 w-4" />
              Админ
            </Link>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-1">
              <span className="hidden max-w-[100px] truncate px-1 text-[11px] text-[var(--text-muted)] lg:inline">
                {user?.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1.5 text-[11px] text-[var(--text-muted)] hover:text-white"
                title="Выйти"
              >
                <LogOut className="h-4 w-4" />
                Выход
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1.5 text-[11px] text-[var(--text-muted)] hover:text-white"
            >
              <User className="h-4 w-4" />
              Войти
            </Link>
          )}
        </div>
      </div>

      {/* Mobile secondary nav */}
      <div className="flex gap-1 overflow-x-auto border-t border-[var(--border)] px-3 py-1.5 md:hidden">
        <NavLink to="/" end className={navLinkClass}>
          <Home className="h-3.5 w-3.5" />
          Главная
        </NavLink>
        <NavLink to="/catalog" className={navLinkClass}>
          <LayoutGrid className="h-3.5 w-3.5" />
          Каталог
        </NavLink>
        <NavLink to="/stores" className={navLinkClass}>
          <Store className="h-3.5 w-3.5" />
          Магазины
        </NavLink>
      </div>
    </header>
  );
}
