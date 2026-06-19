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
  LayoutGrid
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
  const [genre, setGenre] = useState("Electronic Fusion");
  const [prompt, setPrompt] = useState("Hyper-modern industrial rhythmic evolution with ethereal cyan textures");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleRegenerate = async () => {
    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A high-fidelity ${genre} track. DNA Vibe: ${prompt}. Precise Tempo: ${bpm} BPM.`,
        loopAudioDataUri: projectSource || undefined,
        variationStyleDescription: `Architect 3 intentional mutations. Align strictly with the provided DNA signature while evolving rhythmic complexity.`
      });
      
      setVariations(result.variations);
      
      if (user && db) {
        addDoc(collection(db, "users", user.uid, "history"), {
          userId: user.uid,
          prompt: `Neural Evolution: ${genre} - ${prompt}`,
          resultDescription: result.variations[0].description,
          contextGenre: genre,
          createdAt: serverTimestamp()
        });
      }

      toast({ title: "DNA Evolution Success", description: "3 unique mutations architected using contextual project memory." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Evolution Fault", description: "The neural engine encountered a spectral bottleneck." });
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
      toast({ title: "Mutation Secured", description: "Musical DNA committed to Cloud Library." });
    } catch (err) {
      toast({ variant: "destructive", title: "Cloud Fault", description: "Failed to secure neural mutation." });
    }
  };

  return (
    <Card className="glass-panel border-white/15 bg-white/[0.01] rounded-[5.5rem] overflow-hidden shadow-[0_80px_180px_rgba(0,0,0,0.9)] transition-all duration-700 hover:border-accent/40">
      <CardHeader className="p-24 pb-16 bg-gradient-to-b from-white/[0.06] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-8 mb-2">
               <Wand2 className="w-16 h-16 text-accent neon-pulse-accent" />
               <Badge variant="outline" className="bg-accent/15 text-accent border-accent/25 text-[12px] font-black tracking-[0.6em] px-12 py-5 rounded-full uppercase">Adaptive Evolution Core</Badge>
            </div>
            <CardTitle className="text-7xl font-headline font-black tracking-tighter uppercase italic">Evolution Engine</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-2xl max-w-2xl leading-relaxed">
              Intentional music regeneration. Our adaptive model learns from your project DNA to architect purposeful variations.
            </CardDescription>
          </div>
          
          <div className="flex gap-10 p-10 rounded-[4rem] bg-black/70 border border-white/15 shadow-3xl backdrop-blur-3xl animate-float group">
             <div className="flex items-center gap-8">
                <Brain className="w-12 h-12 text-accent group-hover:scale-125 transition-transform duration-500" />
                <div className="flex flex-col">
                   <span className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-1">Learning Model</span>
                   <span className="text-2xl font-black text-accent tracking-tighter uppercase italic neon-text-accent">Morpho_v7.2 Aligned</span>
                </div>
             </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-24 pt-0 space-y-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
          <div className="space-y-6">
            <div className="flex items-center gap-5 ml-8">
               <Fingerprint className="w-6 h-6 text-muted-foreground opacity-60" />
               <span className="text-[13px] font-black uppercase tracking-[0.6em] text-muted-foreground opacity-60">DNA Signature</span>
            </div>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-white/5 border-white/15 text-2xl h-28 rounded-[3.5rem] focus:ring-accent/50 transition-all font-black uppercase tracking-widest px-12 shadow-inner group hover:border-accent/40" 
              placeholder="Electronic Fusion"
            />
          </div>
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-5 ml-8">
               <Cpu className="w-6 h-6 text-muted-foreground opacity-60" />
               <span className="text-[13px] font-black uppercase tracking-[0.6em] text-muted-foreground opacity-60">Mutation Directive</span>
            </div>
            <Input 
              value={prompt} 
              onChange={(e) => setPrompt(e.target.value)} 
              className="bg-white/5 border-white/15 text-2xl h-28 rounded-[3.5rem] focus:ring-accent/50 transition-all font-black uppercase tracking-widest px-12 shadow-inner group hover:border-accent/40" 
              placeholder="Describe the desired evolution..."
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-36 bg-accent text-accent-foreground font-black text-5xl rounded-[4rem] shadow-[0_50px_150px_rgba(6,182,212,0.5)] hover:scale-[1.02] transition-all gap-10 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          {isProcessing ? (
            <RefreshCcw className="w-14 h-14 animate-spin" />
          ) : (
            <Sparkles className="w-14 h-14 fill-current group-hover:animate-bounce" />
          )}
          {isProcessing ? "Architecting DNA..." : "Execute Evolution"}
        </Button>

        {variations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-14 pt-12 animate-in fade-in slide-in-from-bottom-24 duration-1000">
            {variations.map((v, i) => (
              <Card key={i} className="bg-white/5 border-white/15 hover:border-accent/70 transition-all duration-500 group rounded-[5rem] p-16 shadow-[0_40px_100px_rgba(0,0,0,0.6)] hover:-translate-y-10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent pointer-events-none opacity-40" />
                <div className="flex justify-between items-start mb-14 relative z-10">
                  <Badge variant="outline" className="text-[13px] font-black bg-accent/15 border-accent/40 text-accent tracking-[0.5em] px-10 py-4 uppercase rounded-full">Mutation_0{i + 1}</Badge>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleSaveToLibrary(v)}
                    className="h-20 w-20 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-full hover:bg-accent/25 text-accent border border-accent/30 shadow-2xl"
                  >
                    <Save className="w-10 h-10" />
                  </Button>
                </div>
                <div className="space-y-12 relative z-10">
                  <p className="text-3xl text-foreground font-black leading-tight line-clamp-2 uppercase italic tracking-tighter neon-text-accent">{v.description}</p>
                  <div className="p-10 bg-black/80 rounded-[3.5rem] border border-white/10 shadow-inner group-hover:border-accent/30 transition-colors">
                    <p className="text-[13px] text-muted-foreground font-mono leading-relaxed line-clamp-5 uppercase tracking-tighter opacity-95">{v.midiSequenceDescription}</p>
                  </div>
                  <div className="flex items-center gap-8 mt-12">
                    <div className="flex-1 h-4 bg-white/10 rounded-full overflow-hidden shadow-inner border border-white/5">
                      <div className="h-full bg-accent w-[80%] rounded-full shadow-[0_0_35px_rgba(6,182,212,1)] transition-all duration-2000 group-hover:w-[100%]"></div>
                    </div>
                    <Waves className="w-10 h-10 text-accent animate-pulse" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!projectSource && (
          <div className="p-20 rounded-[5rem] bg-accent/5 border border-accent/25 flex flex-col md:flex-row items-center gap-16 shadow-2xl spectrum-grid animate-in zoom-in-95 duration-1000">
            <div className="w-40 h-40 rounded-[4rem] bg-accent/15 flex items-center justify-center text-accent shadow-3xl animate-pulse border border-accent/30">
              <History className="w-20 h-20" />
            </div>
            <div className="space-y-6 text-center md:text-left">
               <p className="text-4xl font-black text-accent tracking-tighter uppercase italic neon-text-accent">Freestyle DNA Standby</p>
               <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl font-medium">
                 The Evolution Core is currently in generative freestyle mode. To enable high-fidelity track-conditioned mutation, upload a master source in the **Entry** tab to synchronize neural project DNA.
               </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}