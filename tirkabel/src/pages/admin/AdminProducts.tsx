import { useEffect, useState, type FormEvent } from "react";
import { categoriesApi, productsApi } from "../../api/api";
import type { Category, Product } from "../../api/types";

const emptyForm = {
  title: "",
  categoryId: "",
  category: "",
  price: "",
  unit: "шт.",
  stock: "0",
  inStock: true,
  image: "",
  specs: "",
  description: "",
};

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | number | null>(null);
  const [msg, setMsg] = useState("");

  const load = () => {
    productsApi.getAll().then(setProducts).catch(console.error);
    categoriesApi.getAll().then(setCategories).catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cat = categories.find((c) => String(c.id) === String(form.categoryId));
    const payload = {
      title: form.title.trim(),
      categoryId: form.categoryId ? Number(form.categoryId) : 1,
      category: cat?.name || form.category || "Без категории",
      price: parseFloat(form.price) || 0,
      unit: form.unit || "шт.",
      stock: parseInt(form.stock, 10) || 0,
      inStock: form.inStock,
      image: form.image.trim() || "/images/product-placeholder.svg",
      specs: form.specs.trim(),
      description: form.description.trim(),
    };
    try {
      if (editId != null) {
        await productsApi.update(editId, payload);
        setMsg("Товар обновлён");
      } else {
        await productsApi.create(payload);
        setMsg("Товар добавлен");
      }
      setForm(emptyForm);
      setEditId(null);
      load();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Ошибка");
    }
  };

  const startEdit = (p: Product) => {
    setEditId(p.id);
    setForm({
      title: p.title,
      categoryId: String(p.categoryId),
      category: p.category,
      price: String(p.price),
      unit: p.unit,
      stock: String(p.stock),
      inStock: p.inStock,
      image: p.image || "",
      specs: p.specs || "",
      description: p.description || "",
    });
  };

  const remove = async (id: string | number) => {
    if (!confirm("Удалить товар?")) return;
    await productsApi.remove(id);
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">Товары</h1>
      <p className="mt-1 text-sm text-[var(--text-muted)]">CRUD продукции</p>

      <form
        onSubmit={onSubmit}
        className="mt-6 grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:grid-cols-2"
      >
        <input
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Название"
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
        />
        <select
          value={form.categoryId}
          onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none"
        >
          <option value="">Категория</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          required
          type="number"
          step="0.01"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          placeholder="Цена"
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none"
        />
        <input
          value={form.unit}
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
          placeholder="Ед. изм. (шт., м)"
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none"
        />
        <input
          type="number"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          placeholder="Остаток"
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none"
        />
        <input
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          placeholder="URL / путь к картинке (/images/...)"
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none sm:col-span-2"
        />
        <input
          value={form.specs}
          onChange={(e) => setForm({ ...form, specs: e.target.value })}
          placeholder="Характеристики"
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none sm:col-span-2"
        />
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Описание"
          rows={2}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none sm:col-span-2"
        />
        <label className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
          <input
            type="checkbox"
            checked={form.inStock}
            onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
          />
          В наличии
        </label>
        <div className="flex gap-2 sm:col-span-2">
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
                setForm(emptyForm);
              }}
              className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm"
            >
              Отмена
            </button>
          )}
        </div>
        {msg && <p className="text-xs text-[var(--accent)] sm:col-span-2">{msg}</p>}
      </form>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--border)]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-[var(--bg-card)] text-xs text-[var(--text-muted)]">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Название</th>
              <th className="px-3 py-2">Категория</th>
              <th className="px-3 py-2">Цена</th>
              <th className="px-3 py-2">Остаток</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-[var(--border)]">
                <td className="px-3 py-2 text-[var(--text-muted)]">{p.id}</td>
                <td className="px-3 py-2 text-white">{p.title}</td>
                <td className="px-3 py-2 text-[var(--text-muted)]">
                  {p.category}
                </td>
                <td className="px-3 py-2 text-[var(--accent)]">
                  {p.price} ₽/{p.unit}
                </td>
                <td className="px-3 py-2">{p.stock}</td>
                <td className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => startEdit(p)}
                    className="mr-2 text-xs text-[var(--accent)]"
                  >
                    Изменить
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(p.id)}
                    className="text-xs text-[var(--danger)]"
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
