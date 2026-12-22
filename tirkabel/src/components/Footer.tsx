import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg-card)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--bg)]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
              </svg>
            </span>
            <span className="text-sm font-bold tracking-wide">ТИРКАБЕЛЬ</span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            ООО ОК 01-ОК 09 «Тиркабель» — кабельно-проводниковая продукция,
            щитовое оборудование и светотехника.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
            Каталог
          </h4>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li>
              <Link to="/catalog" className="hover:text-[var(--accent)]">
                Все товары
              </Link>
            </li>
            <li>
              <Link
                to="/catalog?category=1"
                className="hover:text-[var(--accent)]"
              >
                Кабель и провод
              </Link>
            </li>
            <li>
              <Link
                to="/catalog?category=2"
                className="hover:text-[var(--accent)]"
              >
                Щитовое оборудование
              </Link>
            </li>
            <li>
              <Link
                to="/catalog?category=3"
                className="hover:text-[var(--accent)]"
              >
                Светотехника
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
            Компания
          </h4>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li>
              <Link to="/news" className="hover:text-[var(--accent)]">
                Новости
              </Link>
            </li>
            <li>
              <Link to="/stores" className="hover:text-[var(--accent)]">
                Магазины
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-[var(--accent)]">
                Вход / Регистрация
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
            Контакты
          </h4>
          <p className="text-sm text-[var(--text-muted)]">
            г. Тирасполь
            <br />
            Приднестровье
          </p>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Учебный SPA-проект (json-server). Демо-авторизация.
          </p>
        </div>
      </div>
      <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--text-muted)]">
        © 2026 ООО ОК 01-ОК 09 «Тиркабель». Учебный проект ПП.01.
      </div>
    </footer>
  );
}
