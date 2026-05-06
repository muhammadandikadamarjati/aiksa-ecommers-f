export type Role = 'CUSTOMER' | 'ADMIN';
export type OrderStatus = 'PENDING' | 'AWAITING_PAYMENT' | 'PAID' | 'PROCESSING' | 'COMPLETED' | 'CANCELLED';
export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED' | 'EXPIRED';
export type ProductCategory = 'DIGITAL_HUB' | 'CREATIVE_STUDIO' | 'ACADEMIC_SUPPORT';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  avatar?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  minPrice?: number;
  maxPrice?: number;
  isPriceRange: boolean;
  category: ProductCategory;
  image?: string;
  images: string[];
  isActive: boolean;
  features: string[];
  duration?: string;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
  customNotes?: string;
}

export interface Payment {
  id: string;
  status: PaymentStatus;
  method?: string;
  amount: number;
  paymentUrl?: string;
  paidAt?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number;
  notes?: string;
  address?: string;
  createdAt: string;
  items: OrderItem[];
  payment?: Payment;
  user?: { name: string; email: string; phone?: string };
}

export interface CartItem {
  product: Product;
  quantity: number;
  price: number;
  customNotes?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    totalPages: number;
  };
}
