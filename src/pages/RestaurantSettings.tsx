import { useState, useEffect, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { Loader2, Save, Upload, Plus, Mail } from 'lucide-react';
import { useRestaurant } from '../hooks/useRestaurant';
import { restaurantService } from '../services/api';
import { googleSignIn, logoutFirebase, initFirebaseAuth } from '../lib/firebase';
import { User } from 'firebase/auth';

export default function RestaurantSettings() {
  const { restaurant, loading, setRestaurant } = useRestaurant('la-trattoria'); // Hardcoded slug for now as per demo logic
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    logo_url: '',
    whatsapp_number: ''
  });

  const [gmailUser, setGmailUser] = useState<User | null>(null);
  const [isConnectingGmail, setIsConnectingGmail] = useState(false);

  useEffect(() => {
    const unsubscribe = initFirebaseAuth(
      (user, token) => setGmailUser(user),
      () => setGmailUser(null)
    );
    return () => unsubscribe();
  }, []);

  const handleConnectGmail = async () => {
    setIsConnectingGmail(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setGmailUser(result.user);
        toast.success("Gmail connecté avec succès !");
      }
    } catch (err: any) {
      toast.error("Erreur de connexion Gmail", { description: err.message });
    } finally {
      setIsConnectingGmail(false);
    }
  };

  const handleDisconnectGmail = async () => {
    try {
      await logoutFirebase();
      setGmailUser(null);
      toast.info("Gmail déconnecté.");
    } catch (err: any) {
      toast.error("Erreur lors de la déconnexion", { description: err.message });
    }
  };

  useEffect(() => {
    if (restaurant) {
      setFormData({
        name: restaurant.name || '',
        address: restaurant.address || '',
        logo_url: restaurant.logo_url || '',
        whatsapp_number: restaurant.whatsapp_number || ''
      });
    }
  }, [restaurant]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (restaurant?.id) {
        await restaurantService.update(restaurant.id, formData);
        setRestaurant({ ...restaurant, ...formData });
      } else {
        const data = await restaurantService.create(formData);
        setRestaurant(data);
      }
      toast.success("Paramètres enregistrés", {
        description: "Vos modifications sont maintenant en ligne."
      });
    } catch (error: any) {
      console.error('Error saving restaurant:', error);
      toast.error("Erreur lors de l'enregistrement", {
        description: error.message
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-12 pb-20">
        <div className="flex justify-between items-center pb-6 border-b border-zinc-900">
            <div className="space-y-4">
                <Skeleton className="h-10 w-64 bg-zinc-900" />
                <Skeleton className="h-4 w-40 bg-zinc-900" />
            </div>
            <Skeleton className="h-14 w-40 bg-zinc-900 rounded-2xl" />
        </div>
        <div className="space-y-12">
            <Skeleton className="h-[400px] w-full rounded-[2.5rem] bg-zinc-900" />
            <Skeleton className="h-[200px] w-full rounded-[2.5rem] bg-zinc-900" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-900">
        <div>
          <h2 className="text-4xl font-bold tracking-tighter uppercase mb-2">Configuration</h2>
          <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em]">Paramètres de l'établissement & AI</p>
        </div>
        <Button 
          onClick={handleSubmit} 
          disabled={saving} 
          className="bg-white text-black hover:bg-zinc-200 rounded-2xl px-10 h-14 font-black uppercase text-[10px] tracking-widest shadow-2xl transition-all hover:scale-105 active:scale-95"
        >
          {saving ? <Loader2 className="mr-3 h-4 w-4 animate-spin" /> : <Save className="mr-3 h-4 w-4" />}
          Enregistrer
        </Button>
      </div>

      <div className="grid gap-12">
        <section className="space-y-8">
           <div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-2">Général</h3>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest leading-relaxed">Informations publiques de votre restaurant.</p>
           </div>
           
           <Card className="border-zinc-900 bg-black rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.4)] overflow-hidden">
             <CardContent className="p-10 space-y-8">
               <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Nom de l'établissement</Label>
                    <Input 
                      id="name" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex: La Trattoria" 
                      className="bg-zinc-950 border-zinc-900 rounded-2xl h-14 px-6 text-sm font-bold uppercase tracking-tight focus:ring-1 focus:ring-white/20 transition-all"
                    />
                  </div>

                  <div className="space-y-4">
                    <Label htmlFor="whatsapp" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">WhatsApp Business</Label>
                    <Input 
                      id="whatsapp" 
                      value={formData.whatsapp_number}
                      onChange={(e) => setFormData({ ...formData, whatsapp_number: e.target.value })}
                      placeholder="Ex: +33612345678" 
                      className="bg-zinc-950 border-zinc-900 rounded-2xl h-14 px-6 font-mono text-sm font-bold focus:ring-1 focus:ring-white/20 transition-all text-emerald-400"
                    />
                  </div>
               </div>

               <div className="space-y-4">
                 <Label htmlFor="address" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Adresse Physique</Label>
                 <Input 
                    id="address" 
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Ex: 12 Rue des Oliviers, 75001 Paris" 
                    className="bg-zinc-950 border-zinc-900 rounded-2xl h-14 px-6 text-sm font-bold tracking-tight focus:ring-1 focus:ring-white/20 transition-all"
                 />
               </div>
             </CardContent>
           </Card>
        </section>

        <section className="space-y-8">
           <div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-2">Identité Visuelle</h3>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest leading-relaxed">Logo et imagerie de marque.</p>
           </div>
           
           <Card className="border-zinc-900 bg-black rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.4)] overflow-hidden">
             <CardContent className="p-10">
               <div className="flex flex-col md:flex-row items-center gap-12">
                 <div className="w-40 h-40 rounded-[3rem] bg-zinc-950 border border-zinc-900 flex flex-col items-center justify-center overflow-hidden group relative cursor-pointer">
                   {formData.logo_url ? (
                     <img src={formData.logo_url} alt="Logo preview" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   ) : (
                     <Upload className="w-8 h-8 text-zinc-700" />
                   )}
                   <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                      <Plus className="text-white w-6 h-6" />
                   </div>
                 </div>
                 <div className="flex-1 space-y-6 w-full">
                   <div className="space-y-4">
                     <Label htmlFor="logo_url" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Logo URL</Label>
                     <Input 
                       id="logo_url" 
                       value={formData.logo_url}
                       onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
                       placeholder="https://..." 
                       className="bg-zinc-950 border-zinc-900 rounded-2xl h-14 px-6 text-sm font-bold tracking-tight focus:ring-1 focus:ring-white/20 transition-all"
                     />
                   </div>
                   <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.2em] leading-relaxed">Recommandation: PNG 512x512px, fond uni ou transparent. L'IA optimisera l'affichage.</p>
                 </div>
               </div>
             </CardContent>
           </Card>
        </section>

        <section className="space-y-8">
           <div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-2">Google Workspace</h3>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest leading-relaxed">Intégration Gmail pour l'envoi d'e-mails et de factures.</p>
           </div>
           
           <Card className="border-zinc-900 bg-black rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.4)] overflow-hidden">
             <CardContent className="p-10">
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                 <div className="space-y-2">
                   <h4 className="text-sm font-bold uppercase tracking-tight text-white flex items-center gap-2">
                     <Mail className="w-5 h-5 text-emerald-500" /> Connexion Gmail
                   </h4>
                   <p className="text-[11px] text-zinc-500 font-medium">Permet à l'application de lire et d'envoyer des e-mails en votre nom.</p>
                   {gmailUser && (
                     <p className="text-emerald-400 text-xs font-bold mt-2">Connecté en tant que: {gmailUser.email}</p>
                   )}
                 </div>
                 
                 {gmailUser ? (
                   <Button 
                     variant="outline"
                     onClick={handleDisconnectGmail}
                     className="border-red-500/50 text-red-500 hover:bg-red-500/10 rounded-xl h-12 px-6 uppercase text-[10px] font-black tracking-widest transition-all"
                   >
                     Déconnecter
                   </Button>
                 ) : (
                    <button 
                      onClick={handleConnectGmail}
                      disabled={isConnectingGmail}
                      className="gsi-material-button bg-white text-black hover:bg-zinc-200 rounded-xl px-6 h-12 font-black uppercase text-[10px] tracking-widest shadow-lg transition-all flex items-center gap-3 disabled:opacity-50"
                    >
                      <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5 block">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                        <path fill="none" d="M0 0h48v48H0z"></path>
                      </svg>
                      {isConnectingGmail ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign in with Google"}
                    </button>
                 )}
               </div>
             </CardContent>
           </Card>
        </section>
      </div>
    </div>
  );
}

