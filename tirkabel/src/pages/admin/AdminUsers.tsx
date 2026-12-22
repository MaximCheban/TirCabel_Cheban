import { useEffect, useState } from "react";
import { usersApi } from "../../api/api";
import type { User } from "../../api/types";

export function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    usersApi.getAll().then(setUsers).catch(console.error);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">Клиенты / пользователи</h1>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        Учётные записи из db (демо)
      </p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--border)]">
        <table className="w-full min-w-[500px] text-left text-sm">
          <thead className="bg-[var(--bg-card)] text-xs text-[var(--text-muted)]">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Имя</th>
              <th className="px-3 py-2">Email</th>
              <th className="px-3 py-2">Телефон</th>
              <th className="px-3 py-2">Роль</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-[var(--border)]">
                <td className="px-3 py-2 text-[var(--text-muted)]">{u.id}</td>
                <td className="px-3 py-2 text-white">{u.name}</td>
                <td className="px-3 py-2">{u.email}</td>
                <td className="px-3 py-2 text-[var(--text-muted)]">
                  {u.phone || "—"}
                </td>
                <td className="px-3 py-2">
                  <span
                    className={
                      u.role === "admin"
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-muted)]"
                    }
                  >
                    {u.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
