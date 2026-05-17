import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Instagram, Utensils, Megaphone, Loader2, Copy, Check, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { generateGeminiContent } from '@/src/lib/gemini';
import confetti from 'canvas-confetti';

export default function AITools() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Inputs
  const [dishName, setDishName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instaTopic, setInstaTopic] = useState('');
  const [brandVibe, setBrandVibe] = useState('');

  const handleGenerate = async (type: 'description' | 'instagram' | 'slogan') => {
    setLoading(true);
    setResult(null);
    setCopied(false);

    let prompt = '';
    let systemInstruction = 'Tu es un expert en marketing digital pour restaurants haut de gamme.';

    if (type === 'description') {
      prompt = `Génère une description gastronomique alléchante pour le plat suivant : "${dishName}". Ingrédients clés : ${ingredients}. La description doit être courte (2-3 phrases) et sophistiquée.`;
      systemInstruction = "Tu es un rédacteur gastronomique pour un guide Michelin. Ton style est élégant, évocateur et donne faim.";
    } else if (type === 'instagram') {
      prompt = `Rédige une légende Instagram captivante pour un restaurant sur le thème : "${instaTopic}". Inclus des emojis pertinents et 5 hashtags populaires en français.`;
      systemInstruction = "Tu es un community manager expert en food. Ton ton est cool, engageant et utilise parfaitement les codes d'Instagram.";
    } else if (type === 'slogan') {
      prompt = `Génère 5 slogans marketing percutants pour un restaurant avec cette ambiance : "${brandVibe}". Les slogans doivent être courts et mémorables.`;
      systemInstruction = "Tu es un concepteur-rédacteur publicitaire. Tu excelles dans les punchlines courtes et mémorables.";
    }

    try {
      const data = await generateGeminiContent(prompt, systemInstruction);
      setResult(data.text);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#ffffff', '#000000']
      });
    } catch (error) {
      console.error(error);
      setResult("Désolé, une erreur est survenue lors de la génération. Veuillez vérifier votre clé API Gemini.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 sm:space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-900">
        <div className="text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter uppercase mb-2">Studio IA</h2>
          <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em]">Propulsé par Gemini • Marketing & Créativité</p>
        </div>
        <div className="flex items-center justify-center sm:justify-start gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full w-fit mx-auto md:mx-0">
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
           <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">IA Opérationnelle</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 sm:gap-12">
        <div className="lg:col-span-12">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="bg-zinc-950 border border-zinc-900 rounded-2xl sm:rounded-[1.5rem] p-1.5 h-auto sm:h-16 w-full max-w-2xl mb-8 sm:mb-10 flex flex-col sm:flex-row">
              <TabsTrigger value="description" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:text-black text-zinc-500 px-6 py-3 sm:py-0 text-[10px] font-bold uppercase tracking-widest transition-all gap-2">
                <Utensils size={14} /> Descriptions
              </TabsTrigger>
              <TabsTrigger value="instagram" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:text-black text-zinc-500 px-6 py-3 sm:py-0 text-[10px] font-bold uppercase tracking-widest transition-all gap-2">
                <Instagram size={14} /> Instagram
              </TabsTrigger>
              <TabsTrigger value="slogan" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:text-black text-zinc-500 px-6 py-3 sm:py-0 text-[10px] font-bold uppercase tracking-widest transition-all gap-2">
                <Megaphone size={14} /> Slogans
              </TabsTrigger>
            </TabsList>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
              <div className="space-y-8">
                <TabsContent value="description" className="mt-0 space-y-6">
                  <div className="space-y-4">
                    <Label htmlFor="dish" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Nom du plat</Label>
                    <Input 
                      id="dish" 
                      value={dishName}
                      onChange={(e) => setDishName(e.target.value)}
                      placeholder="Ex: Risotto aux Truffes Noires" 
                      className="bg-zinc-950 border-zinc-900 rounded-2xl h-14 px-6 text-sm font-bold tracking-tight focus:ring-1 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div className="space-y-4">
                    <Label htmlFor="ingredients" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Ingrédients ou détails clés</Label>
                    <Textarea 
                      id="ingredients" 
                      value={ingredients}
                      onChange={(e) => setIngredients(e.target.value)}
                      placeholder="Ex: Riz Carnaroli, truffe fraîche du Périgord, parmesan 24 mois, bouillon de volaille maison." 
                      className="bg-zinc-950 border-zinc-900 rounded-2xl min-h-[120px] p-6 text-sm font-bold tracking-tight focus:ring-1 focus:ring-emerald-500/20"
                    />
                  </div>
                  <Button 
                    onClick={() => handleGenerate('description')}
                    disabled={loading || !dishName}
                    className="w-full bg-white text-black hover:bg-zinc-200 rounded-2xl h-16 font-black uppercase text-[11px] tracking-widest shadow-2xl transition-all"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin mr-3" /> : <Sparkles className="w-5 h-5 mr-3" />}
                    Générer la description
                  </Button>
                </TabsContent>

                <TabsContent value="instagram" className="mt-0 space-y-6">
                  <div className="space-y-4">
                    <Label htmlFor="topic" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Sujet du post</Label>
                    <Textarea 
                      id="topic" 
                      value={instaTopic}
                      onChange={(e) => setInstaTopic(e.target.value)}
                      placeholder="Ex: Nouveau menu d'été, cocktail signature du mois, coulisses de la cuisine avec le chef..." 
                      className="bg-zinc-950 border-zinc-900 rounded-2xl min-h-[150px] p-6 text-sm font-bold tracking-tight focus:ring-1 focus:ring-emerald-500/20"
                    />
                  </div>
                  <Button 
                    onClick={() => handleGenerate('instagram')}
                    disabled={loading || !instaTopic}
                    className="w-full bg-white text-black hover:bg-zinc-200 rounded-2xl h-16 font-black uppercase text-[11px] tracking-widest shadow-2xl transition-all"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin mr-3" /> : <Sparkles className="w-5 h-5 mr-3" />}
                    Rédiger le post
                  </Button>
                </TabsContent>

                <TabsContent value="slogan" className="mt-0 space-y-6">
                  <div className="space-y-4">
                    <Label htmlFor="vibe" className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Ambiance / Vibe du restaurant</Label>
                    <Input 
                      id="vibe" 
                      value={brandVibe}
                      onChange={(e) => setBrandVibe(e.target.value)}
                      placeholder="Ex: Bistro moderne, Gastronomique chic, Street-food authentique..." 
                      className="bg-zinc-950 border-zinc-900 rounded-2xl h-14 px-6 text-sm font-bold tracking-tight focus:ring-1 focus:ring-emerald-500/20"
                    />
                  </div>
                  <Button 
                    onClick={() => handleGenerate('slogan')}
                    disabled={loading || !brandVibe}
                    className="w-full bg-white text-black hover:bg-zinc-200 rounded-2xl h-16 font-black uppercase text-[11px] tracking-widest shadow-2xl transition-all"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin mr-3" /> : <Sparkles className="w-5 h-5 mr-3" />}
                    Trouver des slogans
                  </Button>
                </TabsContent>
              </div>

              {/* Result Area */}
              <div className="relative group">
                <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full opacity-50 group-hover:opacity-80 transition-opacity"></div>
                <Card className="border-zinc-900 bg-black/40 backdrop-blur-xl rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,1)] overflow-hidden relative border-dashed">
                  <CardHeader className="px-10 pt-10 pb-6 border-b border-zinc-900/50">
                    <div className="flex items-center justify-between">
                       <CardTitle className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">Résultat Généré</CardTitle>
                       {result && (
                         <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={copyToClipboard}
                          className="h-10 w-10 p-0 text-zinc-500 hover:text-white rounded-xl"
                         >
                           {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                         </Button>
                       )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 sm:p-4">
                    <ScrollArea className="h-[400px] sm:h-[500px]">
                      <div className="p-10 min-h-[400px] flex flex-col items-center justify-center text-center">
                        {result ? (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full text-left"
                          >
                            <p className="text-zinc-200 text-lg leading-relaxed font-medium whitespace-pre-wrap">
                              {result}
                            </p>
                          </motion.div>
                        ) : (
                          <div className="space-y-6 py-12">
                            <div className="w-20 h-20 bg-zinc-900/50 rounded-3xl flex items-center justify-center mx-auto border border-zinc-800">
                               <Sparkles className="w-10 h-10 text-zinc-700" />
                            </div>
                            <div>
                              <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Prêt à créer du contenu ?</p>
                              <p className="text-zinc-700 text-xs mt-2 italic px-10">Sélectionnez un outil et remplissez les détails pour voir la magie opérer avec Gemini.</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
                
                {result && (
                  <div className="absolute -bottom-4 right-10">
                    <Button 
                      variant="outline" 
                      onClick={() => setResult(null)}
                      className="bg-black border-zinc-900 rounded-full h-10 px-6 text-[9px] font-black uppercase tracking-widest hover:bg-zinc-900 transition-all gap-2"
                    >
                      <RefreshCw size={12} /> Recommencer
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
