export interface Order {
  id: string;
  customer_name: string;
  description: string;
  phone_number: string;
  email: string;
  final_price: number;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
}

// Interface for database operations (matches the database schema exactly)
export interface DatabaseOrder {
  id: string;
  customer_name: string;
  description: string;
  phone_number: string;
  email: string;
  final_price: number;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
}

export type OrderStatus = 
  | 'pending'      // در انتظار
  | 'confirmed'    // تأیید شده
  | 'processing'   // در حال پردازش
  | 'shipped'      // ارسال شده
  | 'delivered'    // تحویل داده شده
  | 'cancelled';   // لغو شده

export interface OrderFormData {
  customer_name: string;
  description: string;
  phone_number: string;
  email: string;
  final_price: number;
  status: OrderStatus;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'در انتظار',
  confirmed: 'تأیید شده',
  processing: 'در حال پردازش',
  shipped: 'ارسال شده',
  delivered: 'تحویل داده شده',
  cancelled: 'لغو شده',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending: '#FFA726',
  confirmed: '#42A5F5',
  processing: '#AB47BC',
  shipped: '#26A69A',
  delivered: '#66BB6A',
  cancelled: '#EF5350',
};
