"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, RefreshCcw, Save, Wand2, Zap, History, Music, Music4 } from "lucide-react";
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
  const [prompt, setPrompt] = useState("Ethereal atmosphere with driving rhythmic energy");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleRegenerate = async () => {
    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A high-fidelity ${genre} track. Context: ${prompt}. Tempo: ${bpm} BPM.`,
        loopAudioDataUri: projectSource || undefined,
        variationStyleDescription: `Generate 3 distinct controllable mutations. Focus on unique harmonic voicings and spectral textures.`
      });
      
      setVariations(result.variations);
      
      if (user && db) {
        addDoc(collection(db, "users", user.uid, "history"), {
          userId: user.uid,
          prompt: `Regeneration: ${genre} - ${prompt}`,
          resultDescription: result.variations[0].description,
          contextGenre: genre,
          createdAt: serverTimestamp()
        });
      }

      toast({ title: "Neural Evolution Complete", description: "Architected 3 unique variations inspired by MusicGen logic." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Mutation Failure", description: "The evolution engine encountered an error." });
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
      toast({ title: "Mutation Saved", description: "Audio DNA synced to Cloud Library." });
    } catch (err) {
      toast({ variant: "destructive", title: "Save Error", description: "Failed to sync mutation." });
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.01] rounded-[2.5rem] overflow-hidden shadow-2xl">
      <CardHeader className="p-10 pb-4 bg-white/[0.01]">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-3xl font-headline font-black flex items-center gap-4 uppercase tracking-tighter">
              <Wand2 className="w-8 h-8 text-accent neon-pulse" />
              Evolution Engine
            </CardTitle>
            <CardDescription className="text-muted-foreground font-medium">Controllable music generation inspired by MusicGen architectures.</CardDescription>
          </div>
          <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 text-[10px] uppercase font-bold tracking-widest px-5 py-2 rounded-full shadow-lg">
            NEURAL MUTATION ACTIVE
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-10 pt-4 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Genre Target</span>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-white/5 border-white/10 text-sm h-14 rounded-2xl focus:ring-accent/50 transition-all font-bold" 
              placeholder="e.g. Cyber-Punk"
            />
          </div>
          <div className="md:col-span-2 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Instruction Prompt</span>
            <Input 
              value={prompt} 
              onChange={(e) => setPrompt(e.target.value)} 
              className="bg-white/5 border-white/10 text-sm h-14 rounded-2xl focus:ring-accent/50 transition-all font-bold" 
              placeholder="e.g. 80s synth bass with melodic bells"
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-20 bg-accent text-accent-foreground font-black text-xl rounded-[1.5rem] shadow-[0_20px_60px_rgba(6,182,212,0.3)] hover:scale-[1.01] transition-all gap-4 group"
        >
          {isProcessing ? (
            <RefreshCcw className="w-7 h-7 animate-spin" />
          ) : (
            <Sparkles className="w-7 h-7 fill-current group-hover:animate-bounce" />
          )}
          {isProcessing ? "ARCHITECTING UNIQUE DNA..." : "EXECUTE EVOLUTION"}
        </Button>

        {variations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {variations.map((v, i) => (
              <Card key={i} className="bg-white/5 border-white/10 hover:border-accent/40 transition-all group rounded-[2rem] p-6 shadow-2xl hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent pointer-events-none" />
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <Badge variant="outline" className="text-[10px] font-black bg-accent/10 border-accent/20 text-accent tracking-widest px-3 uppercase">Mutation_{i + 1}</Badge>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleSaveToLibrary(v)}
                    className="h-10 w-10 opacity-0 group-hover:opacity-100 transition-all rounded-full hover:bg-accent/20 text-accent"
                  >
                    <Save className="w-5 h-5" />
                  </Button>
                </div>
                <div className="space-y-4 relative z-10">
                  <p className="text-xs text-foreground font-bold leading-tight line-clamp-2">{v.description}</p>
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                    <p className="text-[9px] text-muted-foreground font-mono leading-relaxed line-clamp-3">{v.midiSequenceDescription}</p>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-accent w-3/4 rounded-full opacity-60 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
                    </div>
                    <Music4 className="w-3.5 h-3.5 text-accent/50" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!projectSource && (
          <div className="p-8 rounded-[2rem] bg-accent/5 border border-accent/20 flex items-center gap-6">
            <div className="w-16 h-16 rounded-3xl bg-accent/10 flex items-center justify-center text-accent">
              <History className="w-8 h-8" />
            </div>
            <div className="space-y-1">
               <p className="text-base font-black text-accent tracking-tight uppercase">Melody Conditioning Active</p>
               <p className="text-xs text-muted-foreground leading-snug">The engine is currently in freestyle mode. Upload a source track to enable audio-conditioned mutation.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}