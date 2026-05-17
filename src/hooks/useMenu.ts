import { useState, useEffect } from 'react';
import { MenuItem } from '../types';
import { menuService } from '../services/api';

export function useMenu(restaurantId?: string) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!restaurantId) return;

    async function load() {
      try {
        setLoading(true);
        const data = await menuService.getByRestaurantId(restaurantId);
        setItems(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [restaurantId]);

  return { items, loading, error, setItems };
}
