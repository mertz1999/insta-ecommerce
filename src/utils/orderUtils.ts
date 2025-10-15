import { Order, DatabaseOrder, OrderFormData } from '../types';

// Convert database order to app order format
export const dbOrderToAppOrder = (dbOrder: DatabaseOrder): Order => ({
  id: dbOrder.id,
  customer_name: dbOrder.customer_name,
  description: dbOrder.description,
  phone_number: dbOrder.phone_number,
  email: dbOrder.email,
  status: dbOrder.status,
  created_at: dbOrder.created_at,
  updated_at: dbOrder.updated_at,
});

// Convert app order to database order format
export const appOrderToDbOrder = (appOrder: Order): DatabaseOrder => ({
  id: appOrder.id,
  customer_name: appOrder.customer_name,
  description: appOrder.description,
  phone_number: appOrder.phone_number,
  email: appOrder.email,
  status: appOrder.status,
  created_at: appOrder.created_at,
  updated_at: appOrder.updated_at,
});

// Convert form data to database order format (for creating new orders)
export const formDataToDbOrder = (formData: OrderFormData): Omit<DatabaseOrder, 'id' | 'created_at' | 'updated_at'> => ({
  customer_name: formData.customer_name,
  description: formData.description,
  phone_number: formData.phone_number,
  email: formData.email,
  final_price: formData.final_price,
  status: formData.status,
});

// Convert database order to form data format (for editing)
export const dbOrderToFormData = (dbOrder: DatabaseOrder): OrderFormData => ({
  customer_name: dbOrder.customer_name,
  description: dbOrder.description,
  phone_number: dbOrder.phone_number,
  email: dbOrder.email,
  final_price: dbOrder.final_price,
  status: dbOrder.status,
});
