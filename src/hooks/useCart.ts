import { useState, useCallback } from 'react';
import { MenuItem } from '../types';
import { toast } from 'sonner';

export function useCart() {
  const [cart, setCart] = useState<(MenuItem & { quantity: number })[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        toast.success(`+1 ${item.name}`, {
          description: "Ajouté au panier"
        });
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      toast.success(`${item.name} ajouté`, {
        description: "Prêt pour la commande"
      });
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return { cart, setCart, addToCart, total, isCartOpen, setIsCartOpen };
}
