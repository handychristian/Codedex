export type OrderStatus = 'Dikemas' | 'Dikirim' | 'Selesai';

export type PaymentMethod = 'COD' | 'VA BCA' | 'VA Mandiri' | 'ShopeePay' | 'GoPay' | 'OVO';

export type Courier = 'JNE' | 'SiCepat' | 'J&T' | 'Ninja Express' | 'AnterAja';

export type Marketplace = 'Shopee' | 'Tokopedia';

export interface CustomerInfo {
  name: string;
  phone: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
  };
}

export interface Product {
  name: string;
  sku: string;
  variant: string;
  quantity: number;
  pricePerItem: number;
}

export interface PaymentBreakdown {
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
}

export interface ShippingInfo {
  courier: Courier;
  awbNumber: string;
  notes?: string;
}

export interface OrderTimeline {
  orderReceived: Date;
  paymentConfirmed: Date;
  packing?: Date;
  shipped?: Date;
}

export interface Order {
  id: string;
  marketplace: Marketplace;
  date: Date;
  customer: CustomerInfo;
  product: Product;
  payment: PaymentBreakdown;
  paymentMethod: PaymentMethod;
  shipping: ShippingInfo;
  status: OrderStatus;
  timeline: OrderTimeline;
}

export interface DashboardStats {
  totalOrders: number;
  processingOrders: number;
  completedOrders: number;
  totalRevenue: number;
  trend: number; // percentage
  successRate: number; // percentage
}
