import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Utensils, Github, Mail, ArrowLeft, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { motion } from 'motion/react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [isReset, setIsReset] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleAuth = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (isReset) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth?type=recovery`,
        });
        if (error) throw error;
        setMessage('Vérifiez votre boîte mail pour réinitialiser votre mot de passe.');
      } else if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        navigate('/dashboard');
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/dashboard`,
          },
        });
        if (error) throw error;
        setMessage('Compte créé ! Vérifiez votre boîte mail pour confirmer votre inscription.');
      }
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue lors de l'authentification.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuth = async (provider: 'github' | 'google') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center p-4 sm:p-6 font-sans text-zinc-100">
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8">
        <Button variant="ghost" onClick={() => navigate('/')} className="rounded-full flex items-center gap-2 text-zinc-500 hover:text-white uppercase text-[10px] font-bold tracking-widest h-10 px-4">
          <ArrowLeft size={16} /> <span className="hidden sm:inline">Retour</span>
        </Button>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md pt-12 sm:pt-0"
      >
        <div className="flex justify-center mb-10">
          <div className="bg-white p-3 rounded-2xl shadow-[0_0_50px_rgba(255,255,255,0.1)] rotate-3">
            <Utensils className="text-black w-8 h-8" />
          </div>
        </div>

        <Card className="border border-zinc-900 bg-black rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,1)]">
          <CardHeader className="text-center pt-10 px-10">
            <CardTitle className="text-3xl font-bold tracking-tighter text-white uppercase">
              {isReset ? 'Réinitialiser' : (isLogin ? 'Bon retour' : 'Rejoindre')}
            </CardTitle>
            <CardDescription className="text-zinc-600 font-bold uppercase tracking-widest text-[9px] mt-3">
              {isReset ? 'Un lien de récupération vous sera envoyé' : (isLogin ? 'Connectez-vous à RestoMaster' : 'La révolution digitale commence ici')}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 sm:px-10 pb-10">
            {error && (
              <Alert variant="destructive" className="mb-6 bg-red-500/10 border-red-500/20 text-red-500 rounded-2xl">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-xs font-bold uppercase tracking-tight ml-2">{error}</AlertDescription>
              </Alert>
            )}

            {message && (
              <Alert className="mb-6 bg-emerald-500/10 border-emerald-500/20 text-emerald-400 rounded-2xl">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-xs font-bold uppercase tracking-tight ml-2">{message}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleAuth} className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Adresse Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="chef@trattoria.fr" 
                  className="rounded-2xl h-14 bg-zinc-950 border-zinc-900 text-white px-6 focus:ring-zinc-800 transition-all font-bold" 
                  required 
                />
              </div>
              
              {!isReset && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Mot de passe</Label>
                    {isLogin && <button onClick={() => setIsReset(true)} type="button" className="text-[9px] font-black text-zinc-700 hover:text-white uppercase tracking-widest transition-colors">Oublié ?</button>}
                  </div>
                  <Input 
                    id="password" 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="rounded-2xl h-14 bg-zinc-950 border-zinc-900 text-white px-6 focus:ring-zinc-800 transition-all font-bold" 
                    required 
                  />
                </div>
              )}

              <Button type="submit" className="w-full h-16 bg-white text-black hover:bg-zinc-200 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all mt-4" disabled={isLoading}>
                {isLoading ? 'Chargement...' : (isReset ? 'Envoyer le lien' : (isLogin ? 'Connexion' : "S'inscrire"))}
              </Button>
            </form>

            {!isReset && (
              <>
                <div className="relative my-10">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-zinc-900" /></div>
                  <div className="relative flex justify-center text-[9px] uppercase tracking-[0.3em] font-black"><span className="bg-black px-4 text-zinc-700">Ou continuer avec</span></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button onClick={() => handleOAuth('github')} variant="outline" className="rounded-2xl h-14 border-zinc-900 bg-black hover:bg-zinc-900 text-zinc-500 hover:text-white flex gap-3 text-[10px] font-bold uppercase tracking-widest transition-all">
                    <Github size={18} /> Github
                  </Button>
                  <Button onClick={() => handleOAuth('google')} variant="outline" className="rounded-2xl h-14 border-zinc-900 bg-black hover:bg-zinc-900 text-zinc-500 hover:text-white flex gap-3 text-[10px] font-bold uppercase tracking-widest transition-all">
                    <Mail size={18} /> Google
                  </Button>
                </div>
              </>
            )}
          </CardContent>
          <CardFooter className="bg-zinc-950/20 py-8 border-t border-zinc-900 flex justify-center text-[10px]">
             {isReset ? (
                <button 
                  onClick={() => setIsReset(false)}
                  className="text-zinc-600 hover:text-white transition-colors font-black uppercase tracking-widest"
                >
                  Retour à la connexion
                </button>
             ) : (
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-zinc-600 hover:text-white transition-colors font-black uppercase tracking-widest"
                >
                  {isLogin ? "Nouveau ici ? Créer un profil" : "Déjà membre ? Se connecter"}
                </button>
             )}
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
