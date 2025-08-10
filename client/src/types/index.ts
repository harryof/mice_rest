export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar_url?: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  name_ru: string;
  icon: string;
  type: 'food' | 'entertainment';
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  name_ru: string;
  description: string;
  description_ru: string;
  price: number;
  image_url: string;
  category_id: string;
  is_popular: boolean;
  type: 'food' | 'entertainment';
  duration?: string; // For entertainment items
  created_at: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  user_id: string;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered' | 'cancelled';
  delivery_address: string;
  phone: string;
  notes?: string;
  telegram_chat_id?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  product: Product;
}