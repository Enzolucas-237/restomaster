import { memo } from 'react';
import { Search, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DashboardHeaderProps {
  onMenuClick: () => void;
  restaurantName?: string;
}

export const DashboardHeader = memo(({ onMenuClick, restaurantName = 'La Trattoria' }: DashboardHeaderProps) => {
  return (
    <header className="h-20 border-b border-zinc-900 flex items-center justify-between px-6 md:px-10 bg-black/50 backdrop-blur-xl z-30">
      <div className="flex items-center gap-6">
        <Button 
          variant="ghost" 
          size="sm" 
          className="lg:hidden p-0 h-10 w-10 text-zinc-400 hover:text-white bg-zinc-900/50 border border-zinc-800 rounded-xl"
          onClick={onMenuClick}
        >
          <MoreHorizontal className="w-5 h-5 rotate-90" />
        </Button>
        <div className="hidden sm:flex flex-col">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">{restaurantName}</h2>
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-2">
             <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
             Opérationnel • Live
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 md:gap-8">
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-zinc-950 border border-zinc-900 rounded-full">
           <Search className="w-3.5 h-3.5 text-zinc-600" />
           <input 
            type="text" 
            placeholder="Rechercher..." 
            className="bg-transparent border-none text-xs font-medium focus:ring-0 text-white placeholder:text-zinc-700 w-32 focus:w-48 transition-all"
           />
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-zinc-900">
          <div className="text-right hidden sm:block">
             <p className="text-xs font-bold text-white uppercase tracking-tight">Admin User</p>
             <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Manager</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-zinc-400 hover:border-emerald-500/50 hover:text-white transition-all cursor-pointer">
            {restaurantName.substring(0, 2).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
});

DashboardHeader.displayName = 'DashboardHeader';
