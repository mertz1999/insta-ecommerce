import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { supabase, ORDERS_TABLE } from '../config/supabase';
import { Order, OrderFormData, OrderStatus, DatabaseOrder } from '../types';
import { dbOrderToAppOrder, formDataToDbOrder, dbOrderToFormData } from '../utils/orderUtils';
import { useAuth } from './AuthContext';

interface OrderState {
  orders: Order[];
  loading: boolean;
}

type OrderAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ORDERS'; payload: Order[] }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER'; payload: Order }
  | { type: 'DELETE_ORDER'; payload: string };

const initialState: OrderState = {
  orders: [],
  loading: true,
};

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ORDERS':
      return { ...state, orders: action.payload, loading: false };
    case 'ADD_ORDER':
      return { ...state, orders: [action.payload, ...state.orders] };
    case 'UPDATE_ORDER':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id ? action.payload : order
        ),
      };
    case 'DELETE_ORDER':
      return {
        ...state,
        orders: state.orders.filter(order => order.id !== action.payload),
      };
    default:
      return state;
  }
}

interface OrderContextType {
  state: OrderState;
  addOrder: (orderData: OrderFormData) => Promise<void>;
  updateOrder: (id: string, orderData: Partial<OrderFormData>) => Promise<void>;
  deleteOrder: (id: string) => Promise<void>;
  updateOrderStatus: (id: string, status: OrderStatus) => Promise<void>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(orderReducer, initialState);
  const { state: authState } = useAuth();

  useEffect(() => {
    if (authState.user) {
      loadOrders();
    } else {
      dispatch({ type: 'SET_ORDERS', payload: [] });
    }
  }, [authState.user]);

  const loadOrders = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const { data, error } = await supabase
        .from(ORDERS_TABLE)
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading orders:', error);
        dispatch({ type: 'SET_LOADING', payload: false });
        return;
      }

      const orders = data ? data.map(dbOrderToAppOrder) : [];
      dispatch({ type: 'SET_ORDERS', payload: orders });
    } catch (error) {
      console.error('Error loading orders:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const addOrder = async (orderData: OrderFormData) => {
    try {
      if (!authState.user) {
        throw new Error('User not authenticated');
      }

      const dbOrderData = {
        ...formDataToDbOrder(orderData),
        user_id: authState.user.id,
      };
      
      const { data, error } = await supabase
        .from(ORDERS_TABLE)
        .insert([dbOrderData])
        .select()
        .single();

      if (error) {
        console.error('Error adding order:', error);
        throw error;
      }

      const newOrder = dbOrderToAppOrder(data);
      dispatch({ type: 'ADD_ORDER', payload: newOrder });
    } catch (error) {
      console.error('Error adding order:', error);
      throw error;
    }
  };

  const updateOrder = async (id: string, orderData: Partial<OrderFormData>) => {
    try {
      const { data, error } = await supabase
        .from(ORDERS_TABLE)
        .update(orderData)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating order:', error);
        throw error;
      }

      const updatedOrder = dbOrderToAppOrder(data);
      dispatch({ type: 'UPDATE_ORDER', payload: updatedOrder });
    } catch (error) {
      console.error('Error updating order:', error);
      throw error;
    }
  };

  const deleteOrder = async (id: string) => {
    try {
      const { error } = await supabase
        .from(ORDERS_TABLE)
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting order:', error);
        throw error;
      }

      dispatch({ type: 'DELETE_ORDER', payload: id });
    } catch (error) {
      console.error('Error deleting order:', error);
      throw error;
    }
  };

  const updateOrderStatus = async (id: string, status: OrderStatus) => {
    await updateOrder(id, { status });
  };

  return (
    <OrderContext.Provider
      value={{
        state,
        addOrder,
        updateOrder,
        deleteOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}
