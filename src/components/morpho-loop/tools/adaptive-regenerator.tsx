"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { 
  Sparkles, 
  RefreshCcw, 
  Save, 
  Wand2, 
  Zap, 
  History, 
  Music4,
  Brain,
  Cpu,
  Fingerprint,
  Waves,
  LayoutGrid,
  Activity
} from "lucide-react";
import { generateLoopVariations } from "@/ai/flows/generate-loop-variations";
import { useWorkstation } from "../morpho-shell";
import { useAuth, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { cn } from "@/lib/utils";

export function AdaptiveRegenerator() {
  const { projectSource, bpm } = useWorkstation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [variations, setVariations] = useState<any[]>([]);
  const [genre, setGenre] = useState("Electronic");
  const [prompt, setPrompt] = useState("Make it sound cooler and more futuristic");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleRegenerate = async () => {
    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A high-quality ${genre} track. Feel: ${prompt}. Speed: ${bpm} BPM.`,
        loopAudioDataUri: projectSource || undefined,
        variationStyleDescription: `Create 3 new cool versions. Keep the main vibe but change the rhythm. Use MusicGen melody-guided logic.`
      });
      
      setVariations(result.variations);
      
      if (user && db) {
        addDoc(collection(db, "users", user.uid, "history"), {
          userId: user.uid,
          prompt: `Remix Idea: ${genre} - ${prompt}`,
          resultDescription: result.variations[0].description,
          contextGenre: genre,
          createdAt: serverTimestamp()
        });
      }

      toast({ title: "Remixes Ready!", description: "AI has created 3 controllable variations of your sound." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Remix Error", description: "The AI is having trouble generating new ideas right now." });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSaveToLibrary = async (v: any) => {
    if (!user || !db) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `Remix: ${v.description.substring(0, 20)}...`,
        userId: user.uid,
        audioData: v.audioDataUriPlaceholder,
        type: 'instrumental',
        category: 'loop',
        bpm: bpm,
        key: "Auto",
        createdAt: serverTimestamp(),
      });
      toast({ title: "Saved!", description: "Controllable mutation added to your collection." });
    } catch (err) {
      toast({ variant: "destructive", title: "Save Error", description: "Could not save this remix." });
    }
  };

  return (
    <Card className="glass-panel border-white/15 bg-white/[0.01] rounded-[4.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:border-accent/40">
      <CardHeader className="p-10 md:p-20 pb-8 bg-gradient-to-b from-white/[0.04] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div className="space-y-6">
            <div className="flex items-center gap-6 mb-2">
               <Wand2 className="w-14 h-14 text-accent neon-pulse-accent" />
               <Badge variant="outline" className="bg-accent/15 text-accent border-accent/25 text-[11px] font-black tracking-[0.4em] px-8 py-3 rounded-full uppercase">Controllable Mutations</Badge>
            </div>
            <CardTitle className="text-5xl md:text-7xl font-headline font-black tracking-tighter uppercase italic leading-none">Remix Ideas</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-xl md:text-2xl max-w-2xl leading-relaxed">
              Describe your stylistic vision. Using MusicGen logic, the AI will mutate your current sound while respecting its melodic DNA.
            </CardDescription>
          </div>
          
          {projectSource && (
            <div className="flex items-center gap-6 p-6 rounded-[2.5rem] bg-accent/10 border border-accent/20 animate-float shadow-xl">
               <Activity className="w-8 h-8 text-accent animate-pulse" />
               <div className="flex flex-col">
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Melody Guidance</span>
                  <span className="text-xl font-black text-accent tracking-tighter uppercase italic">Source DNA Locked</span>
               </div>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-10 md:p-20 pt-0 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-4 ml-6">
               <Fingerprint className="w-5 h-5 text-muted-foreground opacity-50" />
               <span className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-60">Music Style</span>
            </div>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-white/5 border-white/10 text-xl h-20 rounded-[2.5rem] focus:ring-accent/40 transition-all font-black uppercase tracking-widest px-8 shadow-inner" 
              placeholder="e.g. Synthwave, Lofi, Techno"
            />
          </div>
          <div className="md:col-span-8 space-y-6">
            <div className="flex items-center gap-4 ml-6">
               <Cpu className="w-5 h-5 text-muted-foreground opacity-50" />
               <span className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-60">Mutation Instruction</span>
            </div>
            <Input 
              value={prompt} 
              onChange={(e) => setPrompt(e.target.value)} 
              className="bg-white/5 border-white/10 text-xl h-20 rounded-[2.5rem] focus:ring-accent/40 transition-all font-black uppercase tracking-widest px-8 shadow-inner" 
              placeholder="e.g. Add orchestral strings and double the bass..."
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-28 bg-accent text-accent-foreground font-black text-3xl rounded-[3rem] shadow-glow-accent hover:scale-[1.02] transition-all gap-8 group"
        >
          {isProcessing ? (
            <RefreshCcw className="w-10 h-10 animate-spin" />
          ) : (
            <Sparkles className="w-10 h-10 fill-current" />
          )}
          {isProcessing ? "AI IS MUTATING..." : "GENERATE MUTATIONS"}
        </Button>

        {variations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            {variations.map((v, i) => (
              <Card key={i} className="bg-white/5 border-white/10 hover:border-accent/50 transition-all duration-500 group rounded-[3.5rem] p-10 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent pointer-events-none opacity-40" />
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <Badge variant="outline" className="text-[11px] font-black bg-accent/10 border-accent/30 text-accent tracking-[0.4em] px-6 py-2 uppercase rounded-full">Variation 0{i + 1}</Badge>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleSaveToLibrary(v)}
                    className="h-12 w-12 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full hover:bg-accent/20 text-accent border border-accent/20"
                  >
                    <Save className="w-6 h-6" />
                  </Button>
                </div>
                <div className="space-y-8 relative z-10">
                  <p className="text-2xl text-foreground font-black leading-tight line-clamp-2 uppercase italic tracking-tighter neon-text-accent">{v.description}</p>
                  <div className="p-6 bg-black/60 rounded-[2.5rem] border border-white/5 shadow-inner">
                    <p className="text-[11px] text-muted-foreground font-mono leading-relaxed line-clamp-4 uppercase tracking-tighter">Harmonic Path: {v.harmonicAnalysis}</p>
                  </div>
                  <div className="flex items-center gap-6 mt-8">
                    <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden shadow-inner border border-white/5">
                      <div className="h-full bg-accent w-[75%] rounded-full shadow-[0_0_20px_rgba(6,182,212,1)] transition-all duration-2000 group-hover:w-[100%]"></div>
                    </div>
                    <Waves className="w-8 h-8 text-accent animate-pulse" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!projectSource && (
          <div className="p-16 rounded-[4rem] bg-accent/5 border border-accent/20 flex flex-col md:flex-row items-center gap-12 shadow-2xl spectrum-grid animate-in zoom-in-95 duration-700">
            <div className="w-32 h-32 rounded-[3rem] bg-accent/10 flex items-center justify-center text-accent shadow-3xl animate-pulse border border-accent/20">
              <History className="w-16 h-16" />
            </div>
            <div className="space-y-4 text-center md:text-left">
               <p className="text-3xl font-black text-accent tracking-tighter uppercase italic">No Source DNA</p>
               <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl font-medium">
                 Import a sound in the **Add Sound** tab to enable "Melody-Guided" mutations. Without a source, the AI will generate random stylistic ideas.
               </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
