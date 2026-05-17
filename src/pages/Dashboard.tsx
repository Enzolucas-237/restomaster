import { useState, useEffect, ReactNode, memo } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { 
  Plus, 
  MoreHorizontal,
  Search,
  ChevronRight,
  Sparkles,
  RefreshCw,
  Eye,
  Inbox,
  UtensilsCrossed,
  Settings,
  ShoppingBag
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { QRCodeSVG } from 'qrcode.react';
import { generateGeminiContent } from '@/src/lib/gemini';
import RestaurantSettings from './RestaurantSettings';
import AITools from './AITools';
import { DashboardSidebar } from '../components/layout/DashboardSidebar';
import { DashboardHeader } from '../components/layout/DashboardHeader';
import { StatCard } from '../components/dashboard/StatCard';
import { EmptyState } from '../components/dashboard/EmptyState';
import confetti from 'canvas-confetti';

export default function Dashboard() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading for UX
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAiOptimization = async () => {
    setIsGenerating(true);
    try {
      const prompt = "Analyse mon menu actuel (Italien: Pizzas, Lasagnes, Bruschettas) et suggère 3 plats tendance pour booster les ventes en été.";
      const result = await generateGeminiContent(prompt, "Tu es un expert en marketing de restaurant.");
      setAiSuggestions(result.text);
      confetti();
      toast.success("Intelligence Artificielle synchronisée", {
        description: "De nouvelles recommandations sont disponibles."
      });
    } catch (error) {
      console.error(error);
      toast.error("Erreur de synchronisation IA");
    } finally {
      setIsGenerating(false);
    }
  };
  
  return (
    <div className="flex h-screen bg-[#000000] font-sans text-zinc-100 overflow-hidden">
      <DashboardSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      <main className="flex-1 flex flex-col min-w-0 bg-[#000000]">
        <DashboardHeader 
          onMenuClick={() => setIsSidebarOpen(true)} 
        />

        <div className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 md:p-10">
            <Routes>
              <Route path="/" element={<Overview handleAiOptimization={handleAiOptimization} isGenerating={isGenerating} aiSuggestions={aiSuggestions} isLoading={isLoading} />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/menu" element={<MenuAdmin />} />
              <Route path="/ai" element={<AITools />} />
              <Route path="/settings" element={<RestaurantSettings />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}

interface OverviewProps {
  handleAiOptimization: () => Promise<void>;
  isGenerating: boolean;
  aiSuggestions: string | null;
  isLoading: boolean;
}

function Overview({ handleAiOptimization, isGenerating, aiSuggestions, isLoading }: OverviewProps) {
  if (isLoading) {
    return (
      <div className="space-y-6 sm:space-y-10 max-w-7xl mx-auto">
        <Skeleton className="h-48 w-full rounded-[2.5rem] bg-zinc-900" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-[2rem] bg-zinc-900" />)}
        </div>
        <div className="grid md:grid-cols-12 gap-8">
          <Skeleton className="md:col-span-8 h-[600px] rounded-[2.5rem] bg-zinc-900" />
          <div className="md:col-span-4 space-y-8">
            <Skeleton className="h-64 rounded-[2.5rem] bg-zinc-900" />
            <Skeleton className="h-64 rounded-[2.5rem] bg-zinc-900" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-10 animate-in fade-in duration-700 max-w-7xl mx-auto">
      {/* Top Banner / AI Insight */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden border border-emerald-500/20 group"
      >
        <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors duration-500"></div>
        <div className="absolute top-0 right-0 p-4 sm:p-8">
           <Sparkles className="w-16 h-16 sm:w-24 sm:h-24 text-emerald-500/10 -rotate-12 group-hover:scale-110 transition-transform duration-700" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">Bonjour, La Trattoria.</h2>
            <p className="text-zinc-400 font-medium text-sm sm:text-base">Votre assistant IA a analysé les tendances de la semaine. <span className="text-emerald-400 cursor-pointer hover:underline font-bold" onClick={() => toast.info("Rapport en cours de génération...")}>Voir le rapport →</span></p>
          </div>
          <Button 
            onClick={handleAiOptimization} 
            disabled={isGenerating}
            className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-black font-bold h-12 sm:h-14 px-6 sm:px-8 rounded-xl sm:rounded-2xl shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95"
          >
            {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            Optimiser
          </Button>
        </div>
      </motion.div>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="Chiffre d'Affaires" value="1,240.50 €" trend="+12.4%" trendDir="up" />
        <StatCard label="Commandes Actives" value="12" trend="+3" trendDir="up" />
        <StatCard label="Taux d'Occupation" value="84%" trend="+5.2%" trendDir="up" />
        <StatCard label="Temps Préparation" value="18 min" trend="-2.4%" trendDir="down" />
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        {/* Recent Orders - Technical List */}
        <Card className="md:col-span-8 border-zinc-800/50 bg-[#141414]/50 backdrop-blur-xl rounded-[2.5rem] shadow-none overflow-hidden hover:border-zinc-700/50 transition-colors">
          <CardHeader className="border-b border-zinc-800/50 flex flex-row items-center justify-between px-10 py-8 bg-zinc-950/20">
            <div>
              <CardTitle className="text-xl font-bold text-white tracking-tight leading-none uppercase">Live Feed</CardTitle>
              <CardDescription className="text-zinc-500 font-bold uppercase tracking-widest text-[9px] mt-2">Active Orders • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => toast("Mode recherche activé")} className="rounded-xl border-zinc-800 bg-zinc-900 border-none hover:bg-zinc-800 text-zinc-400 h-10 w-10 p-0">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => toast("Données rafraîchies")} className="rounded-xl border-zinc-800 bg-zinc-900 border-none hover:bg-zinc-800 text-zinc-400 h-10 w-10 p-0">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[550px]">
              <div className="px-10 py-8 space-y-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => toast(`Détails commande #ORD-824 ${i}`)}
                    className="flex items-center justify-between p-6 bg-zinc-950/40 border border-zinc-900 rounded-3xl hover:border-white/10 transition-all group cursor-pointer"
                  >
                    <div className="flex gap-6 items-center">
                      <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center group-hover:bg-zinc-800 transition-colors">
                        <span className="text-[10px] font-black text-zinc-600 uppercase leading-none mb-1">TBL</span>
                        <span className="font-mono text-xl font-bold text-white leading-none">{i * 2 + 1}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <p className="font-bold text-lg text-white uppercase tracking-tight">ORD-824{i}</p>
                          {i === 1 && <Badge className="bg-white text-black text-[9px] font-black uppercase py-0 px-2 rounded-md">Urgent</Badge>}
                        </div>
                        <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-wider">3 items • Pizza Burrata, Lasagne 1982...</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                       <div className="text-right">
                          <p className="font-mono font-bold text-white text-lg">42.50 €</p>
                          <p className="text-[9px] font-black text-zinc-700 uppercase tracking-[0.2em] mt-1">Terminal Pay</p>
                       </div>
                       <Button variant="ghost" className="rounded-xl h-12 w-12 p-0 text-zinc-700 hover:text-white hover:bg-zinc-800">
                          <ChevronRight className="w-5 h-5" />
                       </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right Sidebar Area: Activity + QR */}
        <div className="md:col-span-4 space-y-8">
          {/* Actvity Log */}
          <Card className="border-zinc-900 bg-black rounded-[2.5rem] shadow-none overflow-hidden">
             <CardHeader className="px-8 py-6 border-b border-zinc-900">
                <CardTitle className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">System Log</CardTitle>
             </CardHeader>
             <CardContent className="p-8 space-y-6">
                {[
                  { time: '2m', text: 'New order table 5', icon: <Plus className="w-3 h-3" /> },
                  { time: '8m', text: 'Menu updated by Admin', icon: <Settings className="w-3 h-3" /> },
                  { time: '15m', text: 'Payment received #ORD-823', icon: <ShoppingBag className="w-3 h-3" /> },
                  { time: '22m', text: 'Gemini re-optimized menu', icon: <Sparkles className="w-3 h-3" /> },
                ].map((log, i) => (
                  <div key={i} className="flex gap-4 group cursor-default">
                    <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0 text-zinc-600 group-hover:text-emerald-500 transition-colors">
                      {log.icon}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-zinc-300 leading-tight">{log.text}</p>
                      <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest mt-1">{log.time} ago</p>
                    </div>
                  </div>
                ))}
                <Button variant="ghost" className="w-full text-zinc-600 hover:text-white h-10 text-[10px] font-black uppercase tracking-widest">
                  See Full Log →
                </Button>
             </CardContent>
          </Card>

          {/* QR Station */}
          <Card className="border-zinc-800/50 bg-[#141414]/50 backdrop-blur-xl rounded-[2.5rem] shadow-none overflow-hidden">
            <CardHeader className="border-b border-zinc-800/50 px-8 py-6 bg-zinc-950/20">
              <CardTitle className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">Public Live URL</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center p-10">
              <div className="w-48 h-48 bg-white rounded-3xl p-6 shadow-[0_30px_60px_rgba(0,0,0,0.4)] relative group transition-transform hover:scale-105 duration-500 cursor-pointer">
                <QRCodeSVG value={`${window.location.origin}/m/trattoria`} size={144} />
                <div className="absolute inset-0 bg-black/60 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                   <div className="p-4 bg-white/10 rounded-full border border-white/20"><Eye className="text-white w-6 h-6" /></div>
                </div>
              </div>
              <div className="mt-10 w-full p-4 bg-[#09090b] rounded-2xl border border-zinc-800 text-center flex items-center justify-between px-6">
                <span className="text-[11px] font-mono font-bold text-zinc-500 truncate mr-4">/m/trattoria-live</span>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest cursor-pointer hover:underline">Copy</span>
              </div>
              <Button className="w-full mt-6 h-14 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] transition-all">
                Imprimer le Support
              </Button>
            </CardContent>
          </Card>

          {/* AI Status / Suggestions */}
          <Card className="border-emerald-500/20 bg-emerald-500/5 rounded-[2.5rem] shadow-none overflow-hidden">
             <CardHeader className="px-8 py-6 border-b border-emerald-500/10 flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                      <Sparkles className="w-4 h-4 text-black" />
                   </div>
                   <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest leading-none">Smart Assistant</span>
                </div>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
             </CardHeader>
             <CardContent className="p-8">
               {aiSuggestions ? (
                  <div className="space-y-4">
                    <p className="text-zinc-200 text-xs leading-relaxed italic opacity-90 border-l-2 border-emerald-500/30 pl-4">
                      "{aiSuggestions.substring(0, 150)}..."
                    </p>
                    <Button variant="ghost" className="w-full text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 text-[10px] font-bold uppercase tracking-widest h-10">
                      Ouvrir le chat complet →
                    </Button>
                  </div>
               ) : (
                  <div className="space-y-6">
                    <p className="text-zinc-500 text-xs italic">"Demandez-moi d'analyser vos ventes ou de créer une promotion ciblée."</p>
                    <div className="grid grid-cols-2 gap-3">
                       <div onClick={handleAiOptimization} className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-[9px] font-bold text-zinc-500 uppercase tracking-tighter hover:border-emerald-500/30 cursor-pointer transition-colors text-center">Tendance Été</div>
                       <div onClick={handleAiOptimization} className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-[9px] font-bold text-zinc-500 uppercase tracking-tighter hover:border-emerald-500/30 cursor-pointer transition-colors text-center">Optimiser Prix</div>
                    </div>
                  </div>
               )}
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Orders() {
  const [orders] = useState<any[]>([1, 2, 3, 4, 5, 6]); // Replace with real data logic later

  return (
    <div className="space-y-6 sm:space-y-10 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tighter uppercase mb-2">Commandes</h2>
          <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em]">Historique & Gestion en temps réel</p>
        </div>
        <Tabs defaultValue="all" className="w-full md:w-[400px]">
          <TabsList className="bg-zinc-950 border border-zinc-900 rounded-[1.25rem] p-1 h-14">
            <TabsTrigger value="all" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:text-black text-zinc-500 px-6 text-[10px] font-bold uppercase tracking-widest transition-all">Tous</TabsTrigger>
            <TabsTrigger value="pending" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:text-black text-zinc-500 px-6 text-[10px] font-bold uppercase tracking-widest transition-all">Attente</TabsTrigger>
            <TabsTrigger value="ready" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:text-black text-zinc-500 px-6 text-[10px] font-bold uppercase tracking-widest transition-all">Prêtes</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      {orders.length === 0 ? (
        <EmptyState 
          icon={<Inbox className="w-12 h-12" />}
          title="Aucune commande pour le moment"
          description="Les nouvelles commandes apparaîtront ici en temps réel."
          actionText="Voir les commandes passées"
          onAction={() => toast.info("Archive des commandes")}
        />
      ) : (
        <Card className="border-zinc-900 bg-black shadow-[0_0_50px_rgba(0,0,0,1)] rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-0 overflow-x-auto scrollbar-hide">
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-zinc-900 bg-zinc-950/20">
                  <th className="px-6 sm:px-10 py-4 sm:py-6 text-left text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-black">ID</th>
                  <th className="px-6 sm:px-10 py-4 sm:py-6 text-left text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-black">Emplacement</th>
                  <th className="px-6 sm:px-10 py-4 sm:py-6 text-left text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-black">Statut</th>
                  <th className="px-6 sm:px-10 py-4 sm:py-6 text-left text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-black">Total</th>
                  <th className="px-6 sm:px-10 py-4 sm:py-6 text-center text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-black">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-950">
                {orders.map((i) => (
                  <tr key={i} className="hover:bg-zinc-950/50 transition-colors group">
                    <td className="px-6 sm:px-10 py-6 sm:py-8 font-mono text-[11px] text-zinc-500 group-hover:text-zinc-200 transition-colors tracking-widest">#ORD-100{i}</td>
                    <td className="px-6 sm:px-10 py-6 sm:py-8">
                       <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                          <span className="font-bold text-white text-sm uppercase tracking-tight">Table {i * 2}</span>
                       </div>
                    </td>
                    <td className="px-6 sm:px-10 py-6 sm:py-8">
                      <Badge className="rounded-lg bg-zinc-900 text-zinc-400 border border-zinc-800 text-[9px] uppercase px-3 py-1 font-black tracking-[0.1em]">En cours</Badge>
                    </td>
                    <td className="px-6 sm:px-10 py-6 sm:py-8 font-mono text-base font-bold text-white">{24 + i * 8}.50 €</td>
                    <td className="px-6 sm:px-10 py-6 sm:py-8 text-center">
                      <Button variant="ghost" onClick={() => toast(`Gestion commande #${i}`)} className="rounded-xl h-10 w-10 sm:h-12 sm:w-12 p-0 text-zinc-700 hover:text-white hover:bg-zinc-900 transition-all border border-transparent hover:border-zinc-800">
                        <MoreHorizontal size={18} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function MenuAdmin() {
  const [items] = useState<any[]>([1, 2, 3, 4, 5, 6]); // Replace with real data logic

  return (
    <div className="space-y-6 sm:space-y-10 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tighter uppercase mb-2">La Carte</h2>
          <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em]">Édition & Synchronisation des menus</p>
        </div>
        <Button onClick={() => toast("Ouverture du formulaire d'ajout")} className="bg-white text-black hover:bg-zinc-200 rounded-2xl px-10 h-14 font-black uppercase text-[10px] tracking-widest shadow-2xl transition-all hover:scale-105 active:scale-95">
          <Plus className="w-4 h-4 mr-3" /> Ajouter un Plat
        </Button>
      </div>
      
      {items.length === 0 ? (
        <EmptyState 
          icon={<UtensilsCrossed className="w-12 h-12" />}
          title="Votre carte est vide"
          description="Commencez par ajouter vos plats signatures pour que vos clients puissent commander."
          actionText="Ajouter mon premier plat"
          onAction={() => toast("Ajout premier plat")}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((i) => (
            <Card key={i} className="border-zinc-900 bg-black rounded-[3rem] overflow-hidden hover:border-zinc-800 transition-all group hover:-translate-y-2 shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
              <div className="aspect-[16/10] bg-zinc-950 overflow-hidden relative">
                <img src={`https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80`} alt="Pizza" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-60 group-hover:opacity-100 grayscale hover:grayscale-0 transition-all" />
                <div className="absolute top-6 right-6">
                   <Badge className="bg-black/80 backdrop-blur-md border border-white/10 text-white text-[12px] font-black px-4 py-2 rounded-2xl">{14 + i}.00€</Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
              </div>
              <CardHeader className="p-6 sm:p-10">
                <span className="text-[9px] font-black uppercase text-zinc-700 tracking-[0.3em] mb-4 block">Collection Pizzas</span>
                <CardTitle className="text-xl sm:text-2xl font-bold mb-3 uppercase tracking-tighter">Regina Royale #{i}</CardTitle>
                <CardDescription className="line-clamp-2 text-zinc-600 font-medium text-[13px] leading-relaxed">Sauce tomate artisanale, mozzarella fior di latte, jambon cuit supérieur, champignons de Paris frais.</CardDescription>
              </CardHeader>
              <div className="px-6 sm:px-10 pb-6 sm:pb-10 flex gap-4">
                <Button variant="outline" onClick={() => toast("Édition plat #" + i)} className="flex-1 rounded-2xl border-zinc-900 hover:bg-white hover:text-black font-black text-[10px] uppercase tracking-widest h-12 transition-all">Éditer</Button>
                <Button variant="outline" onClick={() => toast.info("Options supplémentaires")} className="rounded-2xl border-zinc-900 hover:bg-zinc-900 text-zinc-600 px-4 h-12 transition-all"><MoreHorizontal size={18} /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

