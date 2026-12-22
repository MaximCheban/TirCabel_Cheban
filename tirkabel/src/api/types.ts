export interface Category {
  id: number | string;
  name: string;
  slug?: string;
  image?: string;
}

export interface Product {
  id: number | string;
  title: string;
  categoryId: number | string;
  category: string;
  price: number;
  unit: string;
  stock: number;
  inStock: boolean;
  image?: string;
  specs?: string;
  description?: string;
}

export interface Article {
  id: number | string;
  title: string;
  slug?: string;
  excerpt: string;
  content: string;
  image?: string;
  publishedAt: string;
  author?: string;
}

export interface OrderItem {
  productId: number | string;
  title: string;
  price: number;
  quantity: number;
  unit: string;
}

export type OrderStatus =
  | "Новый"
  | "Подтверждён"
  | "В сборке"
  | "Выполнен"
  | "Отменён";

export interface Order {
  id: number | string;
  number: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  userId?: number | string | null;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  note?: string;
}

export type UserRole = "user" | "admin";

export interface User {
  id: number | string;
  email: string;
  password: string;
  name: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
}

export interface Store {
  id: number | string;
  name: string;
  address: string;
  phone: string;
  hours: string;
}

export interface AuthUser {
  id: number | string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
}
