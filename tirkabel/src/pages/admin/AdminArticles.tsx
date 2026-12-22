import { useEffect, useState, type FormEvent } from "react";
import { articlesApi } from "../../api/api";
import type { Article } from "../../api/types";

const empty = {
  title: "",
  excerpt: "",
  content: "",
  image: "",
  publishedAt: new Date().toISOString().slice(0, 10),
  author: "Администрация",
};

export function AdminArticles() {
  const [list, setList] = useState<Article[]>([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState<string | number | null>(null);

  const load = () => articlesApi.getAll().then(setList).catch(console.error);
  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      slug: form.title
        .trim()
        .toLowerCase()
        .replace(/[^a-zа-яё0-9]+/gi, "-")
        .slice(0, 60),
    };
    if (editId != null) {
      await articlesApi.update(editId, payload);
    } else {
      await articlesApi.create(payload);
    }
    setForm(empty);
    setEditId(null);
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">Статьи и новости</h1>
      <form
        onSubmit={onSubmit}
        className="mt-6 space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
      >
        <input
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Заголовок"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none"
        />
        <input
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          placeholder="Краткое описание"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none"
        />
        <textarea
          required
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          placeholder="Текст"
          rows={4}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none"
        />
        <div className="flex flex-wrap gap-2">
          <input
            type="date"
            value={form.publishedAt}
            onChange={(e) => setForm({ ...form, publishedAt: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
          />
          <input
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            placeholder="Автор"
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
          />
          <input
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="URL картинки"
            className="min-w-[180px] flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg)]"
        >
          {editId != null ? "Сохранить" : "Опубликовать"}
        </button>
      </form>

      <ul className="mt-6 space-y-3">
        {list.map((a) => (
          <li
            key={a.id}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
          >
            <p className="text-xs text-[var(--text-muted)]">{a.publishedAt}</p>
            <p className="mt-1 text-sm font-medium text-white">{a.title}</p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                className="text-xs text-[var(--accent)]"
                onClick={() => {
                  setEditId(a.id);
                  setForm({
                    title: a.title,
                    excerpt: a.excerpt,
                    content: a.content,
                    image: a.image || "",
                    publishedAt: a.publishedAt,
                    author: a.author || "",
                  });
                }}
              >
                Изменить
              </button>
              <button
                type="button"
                className="text-xs text-[var(--danger)]"
                onClick={async () => {
                  if (confirm("Удалить?")) {
                    await articlesApi.remove(a.id);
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
