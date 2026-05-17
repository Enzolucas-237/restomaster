import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, description, actionText, onAction }: EmptyStateProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center p-20 text-center space-y-6 bg-zinc-950/20 border-2 border-dashed border-zinc-900 rounded-[3rem]"
    >
      <div className="w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center text-zinc-700 border border-zinc-800">
        {icon}
      </div>
      <div className="max-w-md space-y-2">
        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">{title}</h3>
        <p className="text-zinc-600 text-[13px] font-medium leading-relaxed">{description}</p>
      </div>
      {actionText && (
        <Button 
          onClick={onAction}
          className="bg-white text-black hover:bg-zinc-200 rounded-2xl px-10 h-14 font-black uppercase text-[10px] tracking-widest transition-all"
        >
          {actionText}
        </Button>
      )}
    </motion.div>
  );
}
