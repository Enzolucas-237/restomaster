import { supabase } from '../lib/supabase';
import { Restaurant, MenuItem, Order } from '../types';

export const restaurantService = {
  async getBySlug(slug: string): Promise<Restaurant | null> {
    const { data, error } = await supabase
      .from('restaurants')
      .select('*')
      .eq('slug', slug)
      .single();
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: Partial<Restaurant>) {
    const { data, error } = await supabase
      .from('restaurants')
      .update(updates)
      .eq('id', id);
    if (error) throw error;
    return data;
  },

  async create(restaurant: Partial<Restaurant>) {
    const slug = restaurant.name?.toLowerCase().replace(/\s+/g, '-');
    const { data, error } = await supabase
      .from('restaurants')
      .insert([{ ...restaurant, slug }])
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

export const menuService = {
  async getByRestaurantId(restaurantId: string): Promise<MenuItem[]> {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .eq('restaurant_id', restaurantId);
    if (error) throw error;
    return data || [];
  },

  async createItem(item: Partial<MenuItem>) {
    const { data, error } = await supabase
      .from('menu_items')
      .insert([item])
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

export const orderService = {
  async getRecent(restaurantId: string): Promise<Order[]> {
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('restaurant_id', restaurantId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  }
};
