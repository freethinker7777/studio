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
  Waves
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
  const [genre, setGenre] = useState("Modern Fusion");
  const [prompt, setPrompt] = useState("Dark ethereal textures with driving industrial rhythmic pulse");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleRegenerate = async () => {
    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A professional ${genre} track. DNA Vibe: ${prompt}. Tempo: ${bpm} BPM.`,
        loopAudioDataUri: projectSource || undefined,
        variationStyleDescription: `Architect 3 high-fidelity mutations. Ensure intentional harmonic alignment and rhythmic evolution.`
      });
      
      setVariations(result.variations);
      
      if (user && db) {
        addDoc(collection(db, "users", user.uid, "history"), {
          userId: user.uid,
          prompt: `Evolution Core: ${genre} - ${prompt}`,
          resultDescription: result.variations[0].description,
          contextGenre: genre,
          createdAt: serverTimestamp()
        });
      }

      toast({ title: "Evolution Successful", description: "3 intentional mutations architected using learned project DNA." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Evolution Error", description: "The spectral engine encountered a pattern conflict." });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSaveToLibrary = async (v: any) => {
    if (!user || !db) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `Neural Mutation (${genre})`,
        userId: user.uid,
        audioData: v.audioDataUriPlaceholder,
        type: 'instrumental',
        category: 'loop',
        bpm: bpm,
        key: "Auto",
        createdAt: serverTimestamp(),
      });
      toast({ title: "Mutation Saved", description: "Musical DNA committed to Cloud Library." });
    } catch (err) {
      toast({ variant: "destructive", title: "Sync Error", description: "Failed to save mutation DNA." });
    }
  };

  return (
    <Card className="glass-panel border-white/10 bg-white/[0.01] rounded-[5rem] overflow-hidden shadow-2xl">
      <CardHeader className="p-20 pb-16 bg-gradient-to-b from-white/[0.04] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div className="space-y-5">
            <div className="flex items-center gap-6 mb-2">
               <Wand2 className="w-14 h-14 text-accent neon-pulse-accent" />
               <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 text-[11px] font-black tracking-[0.5em] px-10 py-4 rounded-full uppercase">Adaptive Evolution Hub</Badge>
            </div>
            <CardTitle className="text-6xl font-headline font-black tracking-tighter uppercase italic">Evolution Engine</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-xl max-w-xl">
              Intentional music regeneration that learns from your track's DNA to architect purposeful variations.
            </CardDescription>
          </div>
          
          <div className="flex gap-8 p-8 rounded-[3.5rem] bg-black/60 border border-white/10 shadow-3xl backdrop-blur-3xl animate-float">
             <div className="flex items-center gap-6">
                <Brain className="w-10 h-10 text-accent neon-pulse-accent" />
                <div className="flex flex-col">
                   <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-1">Learning Model</span>
                   <span className="text-xl font-black text-accent tracking-tighter uppercase italic neon-text-accent">Morpho_v6.5 Active</span>
                </div>
             </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-20 pt-0 space-y-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-5">
            <div className="flex items-center gap-4 ml-6">
               <Fingerprint className="w-5 h-5 text-muted-foreground" />
               <span className="text-[12px] font-black uppercase tracking-[0.5em] text-muted-foreground opacity-70">DNA Signature</span>
            </div>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-white/5 border-white/10 text-xl h-24 rounded-[3rem] focus:ring-accent/50 transition-all font-black uppercase tracking-widest px-10 shadow-inner" 
              placeholder="Modern Fusion"
            />
          </div>
          <div className="md:col-span-2 space-y-5">
            <div className="flex items-center gap-4 ml-6">
               <Cpu className="w-5 h-5 text-muted-foreground" />
               <span className="text-[12px] font-black uppercase tracking-[0.5em] text-muted-foreground opacity-70">Mutation Directive</span>
            </div>
            <Input 
              value={prompt} 
              onChange={(e) => setPrompt(e.target.value)} 
              className="bg-white/5 border-white/10 text-xl h-24 rounded-[3rem] focus:ring-accent/50 transition-all font-black uppercase tracking-widest px-10 shadow-inner" 
              placeholder="Describe the desired evolution..."
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-32 bg-accent text-accent-foreground font-black text-4xl rounded-[3.5rem] shadow-[0_40px_120px_rgba(6,182,212,0.4)] hover:scale-[1.01] transition-all gap-8 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1200" />
          {isProcessing ? (
            <RefreshCcw className="w-12 h-12 animate-spin" />
          ) : (
            <Sparkles className="w-12 h-12 fill-current group-hover:animate-bounce" />
          )}
          {isProcessing ? "Architecting DNA..." : "Execute Evolution"}
        </Button>

        {variations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-10 animate-in fade-in slide-in-from-bottom-24 duration-1000">
            {variations.map((v, i) => (
              <Card key={i} className="bg-white/5 border-white/10 hover:border-accent/60 transition-all group rounded-[4rem] p-12 shadow-3xl hover:-translate-y-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/15 to-transparent pointer-events-none" />
                <div className="flex justify-between items-start mb-12 relative z-10">
                  <Badge variant="outline" className="text-[12px] font-black bg-accent/10 border-accent/30 text-accent tracking-[0.4em] px-8 py-3 uppercase rounded-full">Mutation_0{i + 1}</Badge>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleSaveToLibrary(v)}
                    className="h-16 w-16 opacity-0 group-hover:opacity-100 transition-all rounded-full hover:bg-accent/20 text-accent border border-accent/20 shadow-2xl"
                  >
                    <Save className="w-8 h-8" />
                  </Button>
                </div>
                <div className="space-y-10 relative z-10">
                  <p className="text-2xl text-foreground font-black leading-tight line-clamp-2 uppercase italic tracking-tighter neon-text-accent">{v.description}</p>
                  <div className="p-8 bg-black/70 rounded-[3rem] border border-white/5 shadow-inner">
                    <p className="text-[12px] text-muted-foreground font-mono leading-relaxed line-clamp-6 uppercase tracking-tighter opacity-90">{v.midiSequenceDescription}</p>
                  </div>
                  <div className="flex items-center gap-6 mt-10">
                    <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-accent w-[85%] rounded-full shadow-[0_0_25px_rgba(6,182,212,1)] opacity-90 transition-all duration-1500 group-hover:w-[100%]"></div>
                    </div>
                    <Waves className="w-8 h-8 text-accent animate-pulse" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!projectSource && (
          <div className="p-16 rounded-[4rem] bg-accent/5 border border-accent/20 flex flex-col md:flex-row items-center gap-12 shadow-3xl spectrum-grid">
            <div className="w-32 h-32 rounded-[3.5rem] bg-accent/10 flex items-center justify-center text-accent shadow-3xl animate-pulse border border-accent/20">
              <History className="w-16 h-16" />
            </div>
            <div className="space-y-4 text-center md:text-left">
               <p className="text-3xl font-black text-accent tracking-tighter uppercase italic neon-text-accent">Freestyle DNA Standby</p>
               <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl font-medium">
                 The Evolution Core is currently in generative freestyle mode. To enable track-conditioned mutation, upload a master source in the **Entry** tab to synchronize neural project DNA.
               </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}