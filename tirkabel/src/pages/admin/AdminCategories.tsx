import { useEffect, useState, type FormEvent } from "react";
import { categoriesApi } from "../../api/api";
import type { Category } from "../../api/types";

export function AdminCategories() {
  const [list, setList] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [editId, setEditId] = useState<string | number | null>(null);

  const load = () => categoriesApi.getAll().then(setList).catch(console.error);
  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const payload = {
      name: name.trim(),
      slug: name.trim().toLowerCase().replace(/\s+/g, "-"),
      image: image.trim() || undefined,
    };
    if (editId != null) {
      await categoriesApi.update(editId, payload);
    } else {
      await categoriesApi.create(payload);
    }
    setName("");
    setImage("");
    setEditId(null);
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">Категории</h1>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        Плоский список (без вложенности)
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-6 flex flex-wrap gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
      >
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Название категории"
          className="min-w-[200px] flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none"
        />
        <input
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Путь к картинке (опц.)"
          className="min-w-[200px] flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg)]"
        >
          {editId != null ? "Сохранить" : "Добавить"}
        </button>
        {editId != null && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setName("");
              setImage("");
            }}
            className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm"
          >
            Отмена
          </button>
        )}
      </form>

      <ul className="mt-6 space-y-2">
        {list.map((c) => (
          <li
            key={c.id}
            className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3"
          >
            <div>
              <p className="text-sm text-white">{c.name}</p>
              <p className="text-xs text-[var(--text-muted)]">id: {c.id}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="text-xs text-[var(--accent)]"
                onClick={() => {
                  setEditId(c.id);
                  setName(c.name);
                  setImage(c.image || "");
                }}
              >
                Изменить
              </button>
              <button
                type="button"
                className="text-xs text-[var(--danger)]"
                onClick={async () => {
                  if (confirm("Удалить категорию?")) {
                    await categoriesApi.remove(c.id);
                    load();
                  }
                }}
              >
                Удалить
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
