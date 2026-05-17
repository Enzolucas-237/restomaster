import { useState, useEffect } from 'react';
import { Restaurant } from '../types';
import { restaurantService } from '../services/api';

export function useRestaurant(slug?: string) {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    
    async function load() {
      try {
        setLoading(true);
        const data = await restaurantService.getBySlug(slug);
        setRestaurant(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setTimeout(() => setLoading(false), 600);
      }
    }

    load();
  }, [slug]);

  return { restaurant, loading, error, setRestaurant };
}
