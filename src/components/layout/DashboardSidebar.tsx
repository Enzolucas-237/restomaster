import { memo, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  UtensilsCrossed, 
  Sparkles, 
  Settings, 
  LogOut, 
  X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/src/context/AuthContext';

interface SidebarItemProps {
  icon: ReactNode;
  label: string;
  to: string;
  active: boolean;
  onClick?: () => void;
}

const SidebarItem = memo(({ icon, label, to, active, onClick }: SidebarItemProps) => (
  <Link 
    to={to} 
    onClick={onClick}
    className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[11px] font-bold uppercase tracking-widest transition-all ${
      active 
        ? 'bg-white text-black shadow-[0_10px_30px_rgba(255,255,255,0.1)]' 
        : 'text-zinc-600 hover:text-zinc-300 hover:bg-zinc-950'
    }`}
  >
    {icon}
    {label}
  </Link>
));

SidebarItem.displayName = 'SidebarItem';

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DashboardSidebar = memo(({ isOpen, onClose }: DashboardSidebarProps) => {
  const location = useLocation();
  const { signOut, user } = useAuth();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-black border-r border-zinc-900 transition-transform duration-300 lg:static lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full py-10 px-8">
          <div className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-black rotate-3">
                R
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase">RestoMaster</span>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              className="lg:hidden p-0 h-8 w-8 text-zinc-500 hover:text-white"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          <nav className="flex-1 space-y-2">
            <SidebarItem icon={<LayoutDashboard size={18} />} label="Overview" to="/dashboard" active={location.pathname === '/dashboard'} onClick={onClose} />
            <SidebarItem icon={<ShoppingBag size={18} />} label="Commandes" to="/dashboard/orders" active={location.pathname === '/dashboard/orders'} onClick={onClose} />
            <SidebarItem icon={<UtensilsCrossed size={18} />} label="Carte Menu" to="/dashboard/menu" active={location.pathname === '/dashboard/menu'} onClick={onClose} />
            <SidebarItem icon={<Sparkles size={18} />} label="Studio IA" to="/dashboard/ai" active={location.pathname === '/dashboard/ai'} onClick={onClose} />
            <SidebarItem icon={<Settings size={18} />} label="Réglages" to="/dashboard/settings" active={location.pathname === '/dashboard/settings'} onClick={onClose} />
          </nav>

          <div className="mt-auto pt-10 border-t border-zinc-900">
            <div className="p-5 bg-zinc-950 rounded-2xl border border-zinc-900 group cursor-pointer hover:border-emerald-500/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Abonnement</p>
                 <Badge className="bg-emerald-500/10 text-emerald-400 text-[9px] font-bold py-0 h-4">PRO</Badge>
              </div>
              <p className="text-xs text-white font-bold">{user?.email?.split('@')[0] || 'La Trattoria'} Premium</p>
              <div className="w-full bg-zinc-900 h-1 rounded-full mt-4 overflow-hidden">
                 <div className="bg-emerald-500 h-full w-4/5"></div>
              </div>
            </div>
            
            <button 
              onClick={() => signOut()}
              className="flex items-center gap-3 px-2 py-3 mt-8 w-full text-xs font-bold text-zinc-600 hover:text-white uppercase tracking-widest transition-colors group"
            >
              <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
              Déconnexion
            </button>
          </div>
        </div>
      </aside>
    </>
  );
});

DashboardSidebar.displayName = 'DashboardSidebar';
