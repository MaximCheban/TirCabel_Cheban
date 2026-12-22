import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Layout } from "../components/Layout";
import { articlesApi } from "../api/api";
import type { Article } from "../api/types";

export function NewsListPage() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    articlesApi.getAll().then(setArticles).catch(console.error);
  }, []);

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-semibold text-white">Новости и статьи</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Информационные материалы о компании
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.id}
              to={`/news/${a.id}`}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 transition hover:border-[var(--accent)]/40"
            >
              <p className="text-xs text-[var(--text-muted)]">
                {a.publishedAt}
                {a.author ? ` · ${a.author}` : ""}
              </p>
              <h2 className="mt-2 text-sm font-medium leading-snug text-white">
                {a.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-xs text-[var(--text-muted)]">
                {a.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export function NewsDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    if (!id) return;
    articlesApi.getById(id).then(setArticle).catch(console.error);
  }, [id]);

  if (!article) {
    return (
      <Layout>
        <p className="py-16 text-center text-sm text-[var(--text-muted)]">
          Загрузка…
        </p>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Link
          to="/news"
          className="text-xs text-[var(--accent)] hover:underline"
        >
          ← Все новости
        </Link>
        <p className="mt-4 text-xs text-[var(--text-muted)]">
          {article.publishedAt}
          {article.author ? ` · ${article.author}` : ""}
        </p>
        <h1 className="mt-2 text-2xl font-semibold leading-snug text-white sm:text-3xl">
          {article.title}
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-[var(--text-muted)]">
          {article.content}
        </p>
      </article>
    </Layout>
  );
}
