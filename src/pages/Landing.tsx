import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Utensils, Zap, Shield, Smartphone, ArrowRight, MessageCircle } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#000000] font-sans text-zinc-100 selection:bg-zinc-500/30">
      {/* Header */}
      <header className="container mx-auto px-6 py-8 flex items-center justify-between border-b border-zinc-900">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-white p-2 rounded-xl text-black font-bold group-hover:rotate-12 transition-transform duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            <Utensils className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white uppercase group-hover:text-zinc-400 transition-colors">RestoMaster</span>
        </div>
        <nav className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
          <a href="#features" className="hover:text-white transition-all hover:-translate-y-0.5">Focus</a>
          <a href="#stats" className="hover:text-white transition-all hover:-translate-y-0.5">Performance</a>
          <a href="#testimonials" className="hover:text-white transition-all hover:-translate-y-0.5">Voices</a>
        </nav>
        <Link 
          to="/auth" 
          className={cn(buttonVariants(), "bg-white text-black hover:bg-zinc-200 rounded-xl px-8 text-[11px] font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95")}
        >
          Connexion
        </Link>
      </header>

      {/* Hero */}
      <main className="container mx-auto px-6 pt-20 sm:pt-32">
        <div className="max-w-5xl mx-auto text-center relative">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-zinc-500/5 blur-[80px] sm:blur-[120px] rounded-full -z-10"></div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-950 border border-zinc-900 rounded-full mb-8 sm:mb-10 shadow-lg"
          >
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-[0_0_10px_white]"></div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.3em]">IA Architecture • Gemini 1.5 Pro</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-7xl md:text-9xl font-bold tracking-tighter text-white leading-[0.9] sm:leading-[0.85] mb-8 sm:mb-12 uppercase"
          >
            L'excellence <br />
            <span className="italic font-serif text-zinc-400">Opérationnelle.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl text-zinc-500 max-w-2xl mx-auto mb-12 sm:mb-16 leading-relaxed font-medium"
          >
            La plateforme tout-en-un pour les restaurateurs cherchant à allier 
            vitesse, précision et intelligence artificielle.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link 
              to="/auth" 
              className={cn(buttonVariants({ size: "lg" }), "bg-white text-black hover:bg-zinc-200 rounded-2xl px-12 h-16 text-[12px] font-bold uppercase tracking-widest flex items-center justify-center transition-all hover:scale-[1.02]")}
            >
              Établir mon restaurant <ArrowRight className="ml-3 w-5 h-5" />
            </Link>
            <Button variant="outline" size="lg" className="rounded-2xl px-10 h-16 text-[12px] uppercase tracking-widest font-bold text-zinc-400 hover:text-white border-zinc-900 hover:bg-zinc-900 transition-all">
              Explorer l'interface
            </Button>
          </motion.div>

          {/* Statistics Section */}
          <section id="stats" className="mt-20 sm:mt-40 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 max-w-5xl mx-auto border-y border-zinc-900 py-12 sm:py-16">
            <StatItem label="Restaurants" value="1.2k+" />
            <StatItem label="Commandes / mois" value="250k" />
            <StatItem label="Temps Gagné" value="35%" />
            <StatItem label="Satisfaction" value="99.9%" />
          </section>

          {/* Visual Placeholder */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 sm:mt-32 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-500/10 to-transparent blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="aspect-[16/9] bg-zinc-950 border border-zinc-900 rounded-2xl sm:rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] relative z-10 p-1 sm:p-2">
              <div className="w-full h-full bg-black rounded-xl sm:rounded-[2.5rem] border border-zinc-900/50 flex items-center justify-center">
                <div className="text-zinc-900 font-mono text-[8px] sm:text-[10px] tracking-[0.5em] sm:tracking-[1em] uppercase px-4 truncate">Control System v.2.4.0</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <section id="features" className="mt-32 sm:mt-64 py-10 sm:py-20">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-3xl sm:text-4xl font-bold text-white uppercase tracking-tighter mb-4">Focus Architectural</h2>
            <p className="text-zinc-600 font-bold uppercase tracking-[0.2em] text-[10px]">L'ingénierie au service du goût</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10 max-w-6xl mx-auto">
            <FeatureCard 
              icon={<Zap className="w-6 h-6" />}
              title="Execution"
              description="Chargement instantané. Une infrastructure pensée pour la haute performance."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Smartphone className="w-6 h-6" />}
              title="Interaction"
              description="Optimisé pour le flux mobile. Expérience client fluide et intuitive."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6" />}
              title="Data Intelligence"
              description="Analytique de pointe. Transformez vos données en levier de croissance."
              delay={0.3}
            />
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="mt-32 sm:mt-64 py-10 sm:py-20 px-6">
           <div className="max-w-4xl mx-auto">
              <div className="mb-12 sm:mb-20">
                 <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.5em] mb-4 sm:mb-6 block">Voices of Excellence</span>
                 <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tighter uppercase leading-[0.9]">Ce qu'ils disent de <br /> l'expérience.</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
                 <TestimonialCard 
                    quote="RestoMaster a radicalement changé notre gestion opérationnelle. L'IA est devenue un membre de l'équipe."
                    author="Marco Rossi"
                    role="Chef Exécutif, La Tavola"
                 />
                 <TestimonialCard 
                    quote="Le menu QR est d'une fluidité exemplaire. Nos clients adorent la rapidité du service WhatsApp."
                    author="Sophie Martin"
                    role="Propriétaire, L'Atelier"
                 />
              </div>
           </div>
        </section>

        {/* Call to Action */}
        <section className="mt-32 sm:mt-64 pb-32 sm:pb-64">
           <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="max-w-6xl mx-auto bg-zinc-950 border border-zinc-900 rounded-[2.5rem] sm:rounded-[4rem] p-10 sm:p-20 text-center relative overflow-hidden"
           >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
              <h2 className="text-4xl sm:text-6xl md:text-8xl font-bold text-white tracking-tighter uppercase mb-8 sm:mb-12 leading-none">Prêt pour le <br /> <span className="text-zinc-600">Prochain Niveau ?</span></h2>
              <div className="flex flex-col items-center justify-center gap-8 sm:gap-10">
                 <Link 
                    to="/auth" 
                    className="w-full sm:w-auto bg-white text-black hover:bg-zinc-200 h-16 sm:h-20 px-10 sm:px-20 rounded-[1.5rem] sm:rounded-[2rem] flex items-center justify-center font-bold uppercase tracking-widest text-xs transition-all hover:scale-105"
                 >
                    Démarrer Maintenant
                 </Link>
                 <div className="flex flex-col sm:flex-row items-center gap-4 text-zinc-500 font-bold uppercase tracking-widest text-[9px] sm:text-[10px]">
                    <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></div> Essai 14 jours</span>
                    <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></div> Sans engagement</span>
                 </div>
              </div>
           </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-32 bg-black">
        <div className="container mx-auto px-6 flex flex-col items-center text-center gap-20">
          <div className="flex flex-col items-center gap-8">
             <div className="bg-white p-4 rounded-3xl text-black font-bold shadow-2xl">
                <Utensils className="w-8 h-8" />
             </div>
             <div className="space-y-2">
                <span className="text-3xl font-bold tracking-tighter text-white uppercase block">RestoMaster</span>
                <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-[1em] block pl-2">System Operations</span>
             </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-20 text-left w-full max-w-4xl mx-auto border-y border-zinc-900 py-20">
             <FooterNav title="Produit" items={['Fonctionnalités', 'Analytique', 'Menu QR', 'API']} />
             <FooterNav title="Société" items={['À propos', 'Blog', 'Carrières', 'Contact']} />
             <FooterNav title="Support" items={['Centre d\'aide', 'Statut', 'Sécurité', 'Légal']} />
             <FooterNav title="Social" items={['Twitter', 'Instagram', 'LinkedIn', 'YouTube']} />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-4xl gap-10">
             <p className="text-zinc-700 text-[10px] font-bold uppercase tracking-[0.2em]">© 2026 RestoMaster Architectural System. Built for Precision.</p>
             <div className="flex gap-10">
                <div className="w-8 h-8 rounded-full border border-zinc-900 flex items-center justify-center text-zinc-700 hover:text-white cursor-pointer transition-colors"><Shield size={14} /></div>
             </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/33600000000?text=Bonjour,%20je%20souhaiterais%20en%20savoir%20plus%20sur%20RestoMaster."
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="fixed bottom-10 right-10 z-50 w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-black shadow-[0_20px_40px_rgba(16,185,129,0.3)] hover:shadow-[0_20px_50px_rgba(16,185,129,0.5)] transition-all cursor-pointer"
      >
        <MessageCircle size={32} fill="black" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full animate-ping"></div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full"></div>
      </motion.a>
    </div>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col items-center md:items-start text-center md:text-left">
       <span className="text-4xl font-bold text-white tracking-tighter mb-2">{value}</span>
       <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{label}</span>
    </div>
  );
}

function TestimonialCard({ quote, author, role }: { quote: string, author: string, role: string }) {
  return (
    <motion.div 
       initial={{ opacity: 0, y: 20 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: true }}
       className="p-8 sm:p-12 bg-zinc-950 border border-zinc-900 rounded-2xl sm:rounded-[3rem] space-y-6 sm:space-y-8"
    >
       <p className="text-xl sm:text-2xl font-bold text-zinc-300 tracking-tight leading-relaxed">"{quote}"</p>
       <div className="flex flex-col">
          <span className="text-white font-bold uppercase tracking-widest text-[11px]">{author}</span>
          <span className="text-zinc-600 font-bold uppercase tracking-widest text-[9px] mt-1">{role}</span>
       </div>
    </motion.div>
  );
}

function FooterNav({ title, items }: { title: string, items: string[] }) {
  return (
    <div className="space-y-6">
       <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.3em]">{title}</h4>
       <ul className="space-y-4">
          {items.map(item => (
             <li key={item} className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest hover:text-white cursor-pointer transition-colors">{item}</li>
          ))}
       </ul>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: ReactNode, title: string, description: string, delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -10 }}
      className="p-8 sm:p-12 bg-zinc-950/20 border border-zinc-900 rounded-2xl sm:rounded-[3rem] transition-all duration-500 hover:bg-zinc-900/50 group"
    >
      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 sm:mb-10 text-white group-hover:bg-white group-hover:text-black transition-all duration-500">
        {icon}
      </div>
      <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-5 text-white tracking-tight uppercase leading-none">{title}</h3>
      <p className="text-zinc-600 leading-relaxed font-bold text-[12px] sm:text-[13px] uppercase tracking-wider">{description}</p>
    </motion.div>
  );
}
