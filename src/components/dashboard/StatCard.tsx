import { memo } from 'react';
import { Card } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  trendDir?: 'up' | 'down';
}

export const StatCard = memo(({ label, value, trend, trendDir }: StatCardProps) => {
  return (
    <Card className="border-zinc-800/50 bg-[#141414]/50 backdrop-blur-xl p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-none flex flex-col justify-between overflow-hidden group hover:border-emerald-500/20 transition-all duration-500">
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
         <Plus className="w-4 h-4 text-emerald-500/30" />
      </div>
      <div>
        <p className="text-zinc-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 sm:mb-4 opacity-70">
          {label}
        </p>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tighter text-white group-hover:text-emerald-400 transition-colors duration-500">
          {value}
        </h3>
      </div>
      <div className="mt-6 sm:mt-8 flex items-center gap-3">
        <div className={cn(
          "px-2 py-1 rounded-lg text-[10px] font-bold",
          trendDir === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-500'
        )}>
          {trend}
        </div>
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest opacity-50">vs last month</span>
      </div>
    </Card>
  );
});

StatCard.displayName = 'StatCard';
