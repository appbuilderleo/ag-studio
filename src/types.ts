export interface Color {
  name: string;
  code: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  gender?: string;
  images: string[];
  colors: Color[];
  sizes: string[];
  description: string;
  details: string[];
  inStock: boolean;
  collectionId?: string | null;
  collection?: any;
}

export interface CartItem {
  id: string; // combination of productId_color_size
  product: Product;
  quantity: number;
  selectedColor: Color;
  selectedSize: string;
}

export interface OrderItem {
  productName: string;
  price: number;
  quantity: number;
  size: string;
  colorName: string;
}

export interface Order {
  id: string;
  clientName: string;
  clientLastName: string;
  email: string;
  address: string;
  complement?: string;
  postalCode: string;
  city: string;
  date: string;
  total: number;
  status: 'Pendente' | 'Aprovado' | 'Recusado';
  items: OrderItem[];
}

export type ViewType = 'storefront' | 'product-detail' | 'checkout' | 'admin' | 'order-success' | 'news' | 'about' | 'collections';

export interface User {
  id: string;
  email: string;
  name: string;
  lastName?: string | null;
  role: 'ADMIN' | 'CUSTOMER' | 'GESTOR';
  address?: string | null;
  city?: string | null;
  postalCode?: string | null;
}
