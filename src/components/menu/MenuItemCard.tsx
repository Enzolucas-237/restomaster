import { memo } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MenuItem } from '@/src/types';
import { toast } from 'sonner';

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
  onOrderSingle: (item: MenuItem) => void;
}

export const MenuItemCard = memo(({ item, onAdd, onOrderSingle }: MenuItemCardProps) => {
  return (
    <motion.div 
      layout
      key={item.id} 
      className="group relative"
    >
      <div className="grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-5 aspect-[4/5] rounded-2xl sm:rounded-[2.5rem] overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl relative transition-transform duration-700 group-hover:scale-[1.02]">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000 opacity-80 group-hover:opacity-100" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        
        <div className="md:col-span-1 border-r border-zinc-900 h-full hidden md:block"></div>
        
        <div className="md:col-span-6 space-y-4 sm:space-y-6">
          <div className="flex justify-between items-start gap-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors tracking-tight uppercase leading-tight sm:leading-none">{item.name}</h3>
            <span className="font-mono text-lg sm:text-xl text-zinc-500 whitespace-nowrap">{item.price}.00€</span>
          </div>
          <p className="text-zinc-500 text-base sm:text-lg leading-relaxed font-medium line-clamp-3 sm:line-clamp-none">{item.description}</p>
          
          <div className="pt-4 sm:pt-6 flex flex-wrap gap-3 sm:gap-4">
            <Button 
              onClick={() => onAdd(item)}
              className="flex-1 bg-white text-black hover:bg-emerald-500 hover:text-black rounded-xl h-12 sm:h-14 font-bold uppercase tracking-widest text-[10px] transition-all shadow-xl active:scale-95"
            >
              Ajouter
            </Button>
            <Button 
              variant="outline" 
              onClick={() => onOrderSingle(item)}
              className="rounded-xl h-12 sm:h-14 border-zinc-800 hover:bg-zinc-900 text-emerald-500 font-bold uppercase tracking-widest text-[9px] flex items-center gap-2 group/wa px-4 sm:px-6 active:scale-95"
            >
               <MessageCircle size={16} className="group-hover/wa:scale-110 transition-transform sm:w-5 sm:h-5" />
               <span className="hidden sm:inline">WhatsApp</span>
            </Button>
            <Button 
              variant="outline" 
              onClick={() => toast.info("Favoris bientôt disponible")}
              className="rounded-xl h-12 sm:h-14 w-12 sm:w-14 p-0 border-zinc-800 hover:bg-zinc-800 text-zinc-500 transition-all active:scale-95"
            >
               <Heart size={18} className="sm:w-5 sm:h-5" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

MenuItemCard.displayName = 'MenuItemCard';
