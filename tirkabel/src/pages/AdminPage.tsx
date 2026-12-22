import { NavLink, Outlet, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  FileText,
  ShoppingBag,
  Users,
  ArrowLeft,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const nav = [
  { to: "/admin", end: true, label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/products", label: "Товары", icon: Package },
  { to: "/admin/categories", label: "Категории", icon: FolderTree },
  { to: "/admin/articles", label: "Статьи", icon: FileText },
  { to: "/admin/orders", label: "Заказы", icon: ShoppingBag },
  { to: "/admin/users", label: "Клиенты", icon: Users },
];

export function AdminPage() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <aside className="hidden w-56 shrink-0 border-r border-[var(--border)] bg-[var(--bg-card)] md:flex md:flex-col">
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--bg)]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-bold tracking-wide">ТИРКАБЕЛЬ</p>
            <p className="text-[10px] text-[var(--text-muted)]">Админ-панель</p>
          </div>
        </div>
        <nav className="flex-1 space-y-0.5 p-3">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                  isActive
                    ? "bg-[var(--accent-dim)] text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-white"
                }`
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-[var(--border)] p-3">
          <p className="truncate px-2 text-xs text-[var(--text-muted)]">
            {user?.email}
          </p>
          <Link
            to="/"
            className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-[var(--text-muted)] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            На сайт
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 md:hidden">
            <span className="text-sm font-bold">Админ</span>
          </div>
          <p className="hidden text-sm text-[var(--text-muted)] md:block">
            Управление каталогом и заказами
          </p>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-muted)] hover:text-white"
            >
              На сайт
            </Link>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-muted)] hover:text-white"
            >
              Выйти
            </button>
          </div>
        </header>

        {/* Mobile nav */}
        <div className="flex gap-1 overflow-x-auto border-b border-[var(--border)] px-2 py-2 md:hidden">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-1.5 text-xs ${
                  isActive
                    ? "bg-[var(--accent-dim)] text-[var(--accent)]"
                    : "text-[var(--text-muted)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
