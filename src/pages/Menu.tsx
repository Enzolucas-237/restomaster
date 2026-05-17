import { useState, useMemo, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Info, X, MessageCircle, ShoppingBag, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { MenuItem } from '../types';
import { useRestaurant } from '../hooks/useRestaurant';
import { useMenu } from '../hooks/useMenu';
import { useCart } from '../hooks/useCart';
import { MenuHeader } from '../components/menu/MenuHeader';
import { MenuItemCard } from '../components/menu/MenuItemCard';

const CATEGORIES = ["Entrées", "Plats", "Desserts", "Boissons"];

export default function Menu() {
  const { slug } = useParams();
  const { restaurant, loading: restaurantLoading, error: restaurantError } = useRestaurant(slug);
  const { items, loading: menuLoading } = useMenu(restaurant?.id);
  const { cart, addToCart, total, isCartOpen, setIsCartOpen } = useCart();
  
  const [activeCategory, setActiveCategory] = useState("Entrées");
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Fallback items if database is empty for demo
  const displayItems = useMemo(() => {
    if (items && items.length > 0) return items;
    return [
      { id: '1', name: "Bruschetta d'Autore", price: 10, category: "Entrées", description: "Pain artisanal au levain, tomates San Marzano, basilic napolitain et huile d'olive terra di bari.", image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?w=500&q=80" },
      { id: '2', name: "Carpaccio de Wagyu", price: 18, category: "Entrées", description: "Bœuf Wagyu tranché fin, roquette sauvage, copeaux de parmesan 24 mois, truffe noire.", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80" },
      { id: '3', name: "Lasagnes à la Bolognaise", price: 21, category: "Plats", description: "Ragoût mijoté 8 heures, plaques de pâtes fraîches aux œufs, béchamel onctueuse.", image: "https://images.unsplash.com/photo-1560717845-968823efbee1?w=500&q=80" },
      { id: '4', name: "Pizza Tartufo Royale", price: 24, category: "Plats", description: "Crème de truffe, mozzarella fior di latte, champignons de Paris, basilic frais.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80" },
      { id: '5', name: "Tiramisu Signature", price: 9, category: "Desserts", description: "Le classique vénitien revisité, mascarpone bio des Alpes, café grand cru.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80" },
      { id: '6', name: "Panna Cotta Coco-Mangue", price: 8, category: "Desserts", description: "Crème légère à la noix de coco, mangue fraîche et coulis passion.", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80" },
    ] as MenuItem[];
  }, [items]);

  const handleCategoryChange = (cat: string) => {
    if (cat === activeCategory) return;
    setIsTransitioning(true);
    setActiveCategory(cat);
    setTimeout(() => setIsTransitioning(false), 400);
  };

  const filteredItems = useMemo(() => 
    displayItems.filter(item => item.category === activeCategory),
  [activeCategory, displayItems]);

  const getWhatsAppUrl = useCallback((text: string) => {
    const phone = restaurant?.whatsapp_number?.replace(/\D/g, '') || '33600000000';
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }, [restaurant]);

  const checkoutWhatsApp = () => {
    const itemsList = cart.map(i => `• *${i.quantity}x* ${i.name} - _${(i.price * i.quantity).toFixed(2)}€_`).join('\n');
    const message = `*NOUVELLE COMMANDE*\n\nRestaurant: ${restaurant?.name || 'La Trattoria'}\n\n${itemsList}\n\n━━━━━━━━━━━━━━━━━━━━\n💰 *Total: ${total.toFixed(2)}€*\n━━━━━━━━━━━━━━━━━━━━\n\n📍 Type: À emporter / Table\n🕒 Heure: ${new Date().toLocaleTimeString()}\n\n_Commande envoyée via RestoMaster_`;
    window.open(getWhatsAppUrl(message), '_blank');
    setIsCartOpen(false);
  };

  const orderSingleItem = useCallback((item: MenuItem) => {
    const message = `Bonjour ! Je souhaiterais commander un(e) *${item.name}* (${item.price}€).\n\nMerci !`;
    window.open(getWhatsAppUrl(message), '_blank');
  }, [getWhatsAppUrl]);

  if (restaurantLoading || menuLoading) {
    return (
      <div className="min-h-screen bg-black overflow-hidden">
        <Skeleton className="h-[50vh] w-full bg-zinc-900" />
        <div className="px-8 py-10 flex gap-8 justify-center">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-6 w-20 bg-zinc-900 rounded-full" />)}
        </div>
        <div className="max-w-4xl mx-auto p-10 space-y-20">
            {[1, 2].map(i => (
                <div key={i} className="grid md:grid-cols-2 gap-10">
                    <Skeleton className="aspect-square rounded-[3rem] bg-zinc-900" />
                    <div className="space-y-6 py-10">
                        <Skeleton className="h-10 w-3/4 bg-zinc-900" />
                        <Skeleton className="h-20 w-full bg-zinc-900" />
                        <div className="flex gap-4">
                            <Skeleton className="h-14 flex-1 bg-zinc-900 rounded-xl" />
                            <Skeleton className="h-14 w-14 bg-zinc-900 rounded-xl" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    );
  }

  if (restaurantError) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-8">
          <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto border border-red-500/20">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white uppercase tracking-tighter mb-4">Erreur Système</h2>
            <p className="text-zinc-500 font-medium text-sm">Nous n'avons pas pu charger le menu. Veuillez vérifier l'URL ou réessayer.</p>
          </div>
          <Button onClick={() => window.location.reload()} className="bg-white text-black hover:bg-zinc-200 rounded-2xl h-14 px-10 font-black uppercase text-[10px] tracking-widest">
            Réessayer
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] font-sans pb-32 text-zinc-100 selection:bg-emerald-500/30">
      <MenuHeader restaurant={restaurant} />

      {/* Category Tabs - Sticky Rail */}
      <div className="sticky top-0 z-20 bg-black/80 backdrop-blur-3xl border-b border-zinc-900 overflow-x-auto no-scrollbar">
        <div className="flex gap-10 px-8 py-6 min-w-max mx-auto justify-center">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`relative py-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-all ${
                activeCategory === cat 
                  ? 'text-white' 
                  : 'text-zinc-600 hover:text-zinc-400'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div 
                  layoutId="activeCategory"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-emerald-500"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Menu List - Luxury Card Style */}
      <main className="px-6 py-12 sm:py-24 max-w-4xl mx-auto min-h-[60vh]">
        <div className="space-y-12 sm:space-y-24">
          <AnimatePresence mode="wait">
            {isTransitioning ? (
              <motion.div
                key="transition-loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 gap-20 py-20"
              >
                 <Skeleton className="aspect-square bg-zinc-900 rounded-[3rem]" />
                 <div className="space-y-6 py-10">
                    <Skeleton className="h-10 w-3/4 bg-zinc-900" />
                    <Skeleton className="h-20 w-full bg-zinc-900" />
                 </div>
              </motion.div>
            ) : (
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="space-y-12 sm:space-y-24"
              >
                {filteredItems.map(item => (
                  <MenuItemCard 
                    key={item.id} 
                    item={item} 
                    onAdd={addToCart} 
                    onOrderSingle={orderSingleItem} 
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Floating Action Button - Modern Cart */}
      {cart.length > 0 && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 w-full max-w-sm px-6 z-50"
        >
          <Button 
            onClick={() => setIsCartOpen(true)}
            className="w-full h-20 bg-emerald-500 text-black rounded-[2rem] shadow-[0_30px_60px_rgba(16,185,129,0.3)] flex items-center justify-between px-10 hover:bg-emerald-400 transition-all hover:-translate-y-1"
          >
            <div className="flex items-center gap-6">
              <div className="relative">
                 <ShoppingCart size={28} strokeWidth={2.5} />
                 <Badge className="absolute -top-2 -right-2 bg-black text-white h-5 w-5 rounded-full p-0 flex items-center justify-center text-[10px] font-bold">
                    {cart.reduce((acc, i) => acc + i.quantity, 0)}
                 </Badge>
              </div>
              <div className="flex flex-col items-start text-left leading-none">
                 <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1">Votre Sélection</span>
                 <span className="font-bold text-sm">Commander</span>
              </div>
            </div>
            <span className="font-mono text-2xl font-bold tracking-tighter">{total}€</span>
          </Button>
        </motion.div>
      )}

      {/* Cart Drawer - Cinematic Style */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 40, stiffness: 400 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-black z-[70] shadow-2xl flex flex-col border-l border-zinc-900"
            >
              <div className="p-10 flex items-center justify-between border-b border-zinc-950">
                <div className="flex flex-col">
                   <h3 className="text-3xl font-bold text-white tracking-tighter uppercase mb-2">Votre Panier</h3>
                   <div className="flex items-center gap-2">
                     <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                     <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Commande en cours</span>
                   </div>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-4 bg-zinc-900 hover:bg-zinc-800 rounded-2xl transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <ScrollArea className="flex-1 p-10">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center opacity-30 gap-6">
                    <ShoppingBag size={64} strokeWidth={1} />
                    <p className="font-bold uppercase tracking-[0.2em] text-[10px]">Le panier est vide</p>
                  </div>
                ) : (
                  <div className="space-y-12">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center group">
                        <div className="space-y-2">
                          <p className="font-bold text-xl text-white group-hover:text-emerald-400 transition-colors uppercase leading-none">{item.name}</p>
                          <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Quantité: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                           <p className="font-mono text-xl text-white">{(item.price * item.quantity).toFixed(2)}€</p>
                        </div>
                      </div>
                    ))}
                    
                    <Separator className="bg-zinc-900 shadow-sm" />
                    
                    <div className="flex justify-between items-end">
                      <div>
                         <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3">Total à régler</p>
                         <p className="text-6xl font-bold text-white tracking-tighter">{total}€</p>
                      </div>
                      <div className="text-right pb-1">
                         <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">+ Service inclus</p>
                      </div>
                    </div>
                  </div>
                )}
              </ScrollArea>

              <div className="p-10 pb-16 space-y-6">
                <Button 
                  onClick={checkoutWhatsApp}
                  disabled={cart.length === 0}
                  className="w-full h-20 bg-emerald-500 text-black font-bold text-xl rounded-3xl flex items-center justify-center gap-4 hover:shadow-[0_0_50px_rgba(16,185,129,0.3)] transition-all uppercase tracking-[0.2em]"
                >
                  <MessageCircle size={28} fill="black" />
                  Commander
                </Button>
                <div className="flex items-center justify-center gap-3 text-zinc-600">
                   <Info size={16} />
                   <p className="text-[10px] uppercase tracking-[0.2em] font-bold">Paiement terminal au restaurant</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
