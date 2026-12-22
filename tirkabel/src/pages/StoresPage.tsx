import { useEffect, useState } from "react";
import { Layout } from "../components/Layout";
import { storesApi } from "../api/api";
import type { Store } from "../api/types";
import { MapPin, Phone, Clock } from "lucide-react";

export function StoresPage() {
  const [stores, setStores] = useState<Store[]>([]);

  useEffect(() => {
    storesApi.getAll().then(setStores).catch(console.error);
  }, []);

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-semibold text-white">Магазины</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Точки продаж в Тирасполе и регионе
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {stores.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5"
            >
              <h2 className="text-sm font-semibold text-white">{s.name}</h2>
              <p className="mt-3 flex items-start gap-2 text-xs text-[var(--text-muted)]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                {s.address}
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs text-[var(--accent)]">
                <Phone className="h-3.5 w-3.5" />
                {s.phone}
              </p>
              <p className="mt-2 flex items-start gap-2 text-xs text-[var(--text-muted)]">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {s.hours}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
