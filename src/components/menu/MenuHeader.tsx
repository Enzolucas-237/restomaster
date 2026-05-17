import { memo } from 'react';
import { motion } from 'motion/react';
import { Utensils, Star } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Restaurant } from '@/src/types';

interface MenuHeaderProps {
  restaurant: Restaurant | null;
}

export const MenuHeader = memo(({ restaurant }: MenuHeaderProps) => {
  return (
    <div className="relative h-[50vh] sm:h-[70vh] flex items-center justify-center overflow-hidden border-b border-zinc-900/50">
      <img 
        src={restaurant?.banner_url || "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80"} 
        className="absolute inset-0 w-full h-full object-cover scale-110 opacity-60 blur-[3px]"
        alt="Restaurant background"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-black/20 to-transparent"></div>
      <div className="relative z-10 text-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 3 }}
          transition={{ type: "spring", damping: 15 }}
          className="w-16 h-16 sm:w-24 sm:h-24 bg-emerald-500 rounded-2xl sm:rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 sm:mb-10 text-black font-bold shadow-[0_0_80px_rgba(16,185,129,0.3)]"
        >
          <Utensils className="w-8 h-8 sm:w-10 sm:h-10" />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter mb-4 sm:mb-6 text-white uppercase"
        >
          {restaurant?.name?.split(' ').map((word, i) => (
             <span key={i} className={i === 1 ? "italic font-serif text-emerald-500" : ""}>{word} </span>
          )) || <span>LA <span className="italic font-serif text-emerald-500">Trattoria</span></span>}
        </motion.h1>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.4em] text-zinc-500">
          <span className="flex items-center gap-2 text-emerald-400">
            <Star size={12} className="fill-current" /> 4.9 RATING
          </span>
          <Separator orientation="vertical" className="hidden sm:block h-4 bg-zinc-800" />
          <span>{restaurant?.description || 'FINE DINING • SINCE 1982'}</span>
        </div>
      </div>
    </div>
  );
});

MenuHeader.displayName = 'MenuHeader';
