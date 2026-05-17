export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo_url?: string;
  banner_url?: string;
  whatsapp_number?: string;
  address?: string;
  theme_color?: string;
  created_at?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  is_available?: boolean;
}

export interface Order {
  id: string;
  restaurant_id: string;
  status: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  items: OrderItem[];
  total_amount: number;
  table_number?: string;
  created_at: string;
}

export interface OrderItem {
  id: string;
  menu_item_id: string;
  quantity: number;
  price_at_time: number;
  name_at_time: string;
}

export interface AIResponse {
  text: string;
}
