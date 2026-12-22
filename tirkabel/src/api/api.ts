import { apiDelete, apiGet, apiPatch, apiPost } from "./httpClient";
import type {
  Article,
  Category,
  Order,
  Product,
  Store,
  User,
} from "./types";

export const productsApi = {
  getAll: () => apiGet<Product[]>("/products"),
  getById: (id: string | number) => apiGet<Product>(`/products/${id}`),
  create: (data: Omit<Product, "id">) => apiPost<Product>("/products", data),
  update: (id: string | number, data: Partial<Product>) =>
    apiPatch<Product>(`/products/${id}`, data),
  remove: (id: string | number) => apiDelete(`/products/${id}`),
};

export const categoriesApi = {
  getAll: () => apiGet<Category[]>("/categories"),
  create: (data: Omit<Category, "id">) =>
    apiPost<Category>("/categories", data),
  update: (id: string | number, data: Partial<Category>) =>
    apiPatch<Category>(`/categories/${id}`, data),
  remove: (id: string | number) => apiDelete(`/categories/${id}`),
};

export const articlesApi = {
  getAll: () => apiGet<Article[]>("/articles"),
  getById: (id: string | number) => apiGet<Article>(`/articles/${id}`),
  create: (data: Omit<Article, "id">) => apiPost<Article>("/articles", data),
  update: (id: string | number, data: Partial<Article>) =>
    apiPatch<Article>(`/articles/${id}`, data),
  remove: (id: string | number) => apiDelete(`/articles/${id}`),
};

export const ordersApi = {
  getAll: () => apiGet<Order[]>("/orders"),
  create: (data: Omit<Order, "id">) => apiPost<Order>("/orders", data),
  update: (id: string | number, data: Partial<Order>) =>
    apiPatch<Order>(`/orders/${id}`, data),
  remove: (id: string | number) => apiDelete(`/orders/${id}`),
};

export const usersApi = {
  getAll: () => apiGet<User[]>("/users"),
  create: (data: Omit<User, "id">) => apiPost<User>("/users", data),
  update: (id: string | number, data: Partial<User>) =>
    apiPatch<User>(`/users/${id}`, data),
  remove: (id: string | number) => apiDelete(`/users/${id}`),
};

export const storesApi = {
  getAll: () => apiGet<Store[]>("/stores"),
};
