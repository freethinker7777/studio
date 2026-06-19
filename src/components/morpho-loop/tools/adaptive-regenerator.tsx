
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
  Activity,
  ArrowRightLeft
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
  const [prompt, setPrompt] = useState("Ethereal cinematic atmosphere with driving rhythmic pulse");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleRegenerate = async () => {
    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A professional ${genre} track. Vibe: ${prompt}. Tempo: ${bpm} BPM.`,
        loopAudioDataUri: projectSource || undefined,
        variationStyleDescription: `Generate 3 high-fidelity controllable mutations. Focus on unique sonic character and harmonic alignment.`
      });
      
      setVariations(result.variations);
      
      if (user && db) {
        addDoc(collection(db, "users", user.uid, "history"), {
          userId: user.uid,
          prompt: `Evolution: ${genre} - ${prompt}`,
          resultDescription: result.variations[0].description,
          contextGenre: genre,
          createdAt: serverTimestamp()
        });
      }

      toast({ title: "Neural Evolution Successful", description: "3 unique mutations architected using adaptive learning DNA." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Evolution Failed", description: "The mutation engine encountered a spectral conflict." });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSaveToLibrary = async (v: any) => {
    if (!user || !db) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `Neural Evolution (${genre})`,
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
    <Card className="glass-panel border-white/10 bg-white/[0.01] rounded-[3.5rem] overflow-hidden shadow-[0_0_120px_rgba(0,0,0,0.7)]">
      <CardHeader className="p-16 pb-12 bg-gradient-to-b from-white/[0.05] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-5 mb-2">
               <Wand2 className="w-12 h-12 text-accent neon-pulse-accent" />
               <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 text-[11px] font-black tracking-[0.4em] px-6 py-2.5 rounded-full uppercase">Adaptive Evolution Core</Badge>
            </div>
            <CardTitle className="text-5xl font-headline font-black tracking-tighter uppercase italic">Evolution Hub</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-lg max-w-xl">
              Controllable music generation that learns from your track's DNA to create intentional variations.
            </CardDescription>
          </div>
          
          <div className="flex gap-6 p-6 rounded-[2.5rem] bg-black/50 border border-white/10 shadow-2xl backdrop-blur-xl">
             <div className="flex items-center gap-5">
                <Brain className="w-8 h-8 text-accent animate-pulse" />
                <div className="flex flex-col">
                   <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Adaptive Load</span>
                   <span className="text-lg font-black text-accent tracking-tighter uppercase">98.4% Learned</span>
                </div>
             </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-16 pt-0 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3 ml-3">
               <Fingerprint className="w-4 h-4 text-muted-foreground" />
               <span className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-60">Genre Signature</span>
            </div>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-white/5 border-white/10 text-lg h-20 rounded-[2rem] focus:ring-accent/50 transition-all font-black uppercase tracking-widest px-8" 
              placeholder="Modern Fusion"
            />
          </div>
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3 ml-3">
               <Cpu className="w-4 h-4 text-muted-foreground" />
               <span className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-60">Evolution Directive</span>
            </div>
            <Input 
              value={prompt} 
              onChange={(e) => setPrompt(e.target.value)} 
              className="bg-white/5 border-white/10 text-lg h-20 rounded-[2rem] focus:ring-accent/50 transition-all font-black uppercase tracking-widest px-8" 
              placeholder="e.g. Dark cinematic pulse with ethereal textures"
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-28 bg-accent text-accent-foreground font-black text-3xl rounded-[2.5rem] shadow-[0_30px_90px_rgba(6,182,212,0.4)] hover:scale-[1.01] transition-all gap-6 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          {isProcessing ? (
            <RefreshCcw className="w-10 h-10 animate-spin" />
          ) : (
            <Sparkles className="w-10 h-10 fill-current group-hover:animate-bounce" />
          )}
          {isProcessing ? "Architecting Unique DNA..." : "Execute Evolution"}
        </Button>

        {variations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10 animate-in fade-in slide-in-from-bottom-20 duration-1000">
            {variations.map((v, i) => (
              <Card key={i} className="bg-white/5 border-white/10 hover:border-accent/50 transition-all group rounded-[3rem] p-10 shadow-2xl hover:-translate-y-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent pointer-events-none" />
                <div className="flex justify-between items-start mb-10 relative z-10">
                  <Badge variant="outline" className="text-[11px] font-black bg-accent/10 border-accent/20 text-accent tracking-[0.3em] px-5 py-2 uppercase rounded-full">Mutation_0{i + 1}</Badge>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleSaveToLibrary(v)}
                    className="h-14 w-14 opacity-0 group-hover:opacity-100 transition-all rounded-full hover:bg-accent/20 text-accent"
                  >
                    <Save className="w-7 h-7" />
                  </Button>
                </div>
                <div className="space-y-8 relative z-10">
                  <p className="text-lg text-foreground font-black leading-tight line-clamp-2 uppercase italic tracking-tighter">{v.description}</p>
                  <div className="p-6 bg-black/60 rounded-[2rem] border border-white/5 shadow-inner">
                    <p className="text-[11px] text-muted-foreground font-mono leading-relaxed line-clamp-5 uppercase tracking-tighter opacity-80">{v.midiSequenceDescription}</p>
                  </div>
                  <div className="flex items-center gap-5 mt-8">
                    <div className="flex-1 h-2.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-accent w-[85%] rounded-full shadow-[0_0_20px_rgba(6,182,212,1)] opacity-80 transition-all duration-1000 group-hover:w-[98%]"></div>
                    </div>
                    <Music4 className="w-6 h-6 text-accent animate-pulse" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!projectSource && (
          <div className="p-12 rounded-[3.5rem] bg-accent/5 border border-accent/20 flex flex-col md:flex-row items-center gap-10 shadow-2xl">
            <div className="w-24 h-24 rounded-[2.5rem] bg-accent/10 flex items-center justify-center text-accent shadow-xl animate-pulse">
              <History className="w-12 h-12" />
            </div>
            <div className="space-y-3 text-center md:text-left">
               <p className="text-2xl font-black text-accent tracking-tighter uppercase italic">Vibe Conditioning Standby</p>
               <p className="text-base text-muted-foreground leading-relaxed max-w-2xl font-medium">
                 The Evolution Engine is currently in Freestyle Mode. To enable track-conditioned mutation, upload a master source in the **Source** tab to synchronize musical DNA.
               </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
