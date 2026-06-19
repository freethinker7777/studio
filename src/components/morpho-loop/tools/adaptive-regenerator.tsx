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
  Music, 
  Music4,
  Brain,
  Layers,
  Cpu,
  Fingerprint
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
  const [prompt, setPrompt] = useState("Ethereal atmosphere with driving rhythmic energy");
  const [learningIntensity, setLearningIntensity] = useState(0.8);
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleRegenerate = async () => {
    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A high-fidelity ${genre} track. Context: ${prompt}. Tempo: ${bpm} BPM. Adaptive learning factor: ${learningIntensity}.`,
        loopAudioDataUri: projectSource || undefined,
        variationStyleDescription: `Generate 3 unique controllable mutations. Ensure harmonic alignment with provided audio DNA.`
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

      toast({ title: "Neural Evolution Successful", description: "3 unique variations architected using Adaptive DNA logic." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Evolution Failed", description: "The mutation engine encountered a conflict." });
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
      toast({ title: "Mutation Saved", description: "Audio DNA committed to Cloud Library." });
    } catch (err) {
      toast({ variant: "destructive", title: "Sync Error", description: "Failed to save mutation DNA." });
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.01] rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.6)]">
      <CardHeader className="p-12 pb-8 bg-gradient-to-b from-white/[0.03] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-4 mb-2">
               <Wand2 className="w-10 h-10 text-accent neon-pulse" />
               <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 text-[10px] font-black tracking-[0.3em] px-5 py-2 rounded-full">ADAPTIVE EVOLUTION ENGINE</Badge>
            </div>
            <CardTitle className="text-4xl font-headline font-black tracking-tighter uppercase italic">Evolution Hub</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-base">
              Controllable music generation inspired by high-end MusicGen architectures.
            </CardDescription>
          </div>
          
          <div className="flex gap-4 p-5 rounded-[2rem] bg-black/40 border border-white/10 shadow-inner">
             <div className="flex items-center gap-4">
                <Brain className="w-6 h-6 text-accent" />
                <div className="flex flex-col">
                   <span className="text-[9px] font-bold text-muted-foreground uppercase">Adaptive Capacity</span>
                   <span className="text-sm font-black text-accent tracking-tighter">98.4% LEARNED</span>
                </div>
             </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-12 pt-0 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 ml-2">
               <Fingerprint className="w-3 h-3 text-muted-foreground" />
               <span className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Genre Signature</span>
            </div>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-white/5 border-white/10 text-base h-16 rounded-[1.5rem] focus:ring-accent/50 transition-all font-bold uppercase tracking-wide" 
              placeholder="e.g. Modern Fusion"
            />
          </div>
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 ml-2">
               <Cpu className="w-3 h-3 text-muted-foreground" />
               <span className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Evolution Instructions</span>
            </div>
            <Input 
              value={prompt} 
              onChange={(e) => setPrompt(e.target.value)} 
              className="bg-white/5 border-white/10 text-base h-16 rounded-[1.5rem] focus:ring-accent/50 transition-all font-bold uppercase tracking-wide" 
              placeholder="e.g. Dark cinematic energy with ethereal pads"
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-24 bg-accent text-accent-foreground font-black text-2xl rounded-[2rem] shadow-[0_25px_80px_rgba(6,182,212,0.3)] hover:scale-[1.01] transition-all gap-5 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          {isProcessing ? (
            <RefreshCcw className="w-8 h-8 animate-spin" />
          ) : (
            <Sparkles className="w-8 h-8 fill-current group-hover:animate-bounce" />
          )}
          {isProcessing ? "ARCHITECTING UNIQUE DNA..." : "EXECUTE EVOLUTION"}
        </Button>

        {variations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            {variations.map((v, i) => (
              <Card key={i} className="bg-white/5 border-white/5 hover:border-accent/40 transition-all group rounded-[2.5rem] p-8 shadow-2xl hover:-translate-y-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent pointer-events-none" />
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <Badge variant="outline" className="text-[10px] font-black bg-accent/10 border-accent/20 text-accent tracking-[0.2em] px-4 py-1.5 uppercase rounded-full">MUTATION_0{i + 1}</Badge>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleSaveToLibrary(v)}
                    className="h-12 w-12 opacity-0 group-hover:opacity-100 transition-all rounded-full hover:bg-accent/20 text-accent"
                  >
                    <Save className="w-6 h-6" />
                  </Button>
                </div>
                <div className="space-y-6 relative z-10">
                  <p className="text-sm text-foreground font-black leading-tight line-clamp-2 uppercase italic tracking-tight">{v.description}</p>
                  <div className="p-5 bg-black/60 rounded-2xl border border-white/5 shadow-inner">
                    <p className="text-[10px] text-muted-foreground font-mono leading-relaxed line-clamp-4 uppercase tracking-tighter">{v.midiSequenceDescription}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-6">
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-accent w-[85%] rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)] opacity-70 transition-all duration-1000 group-hover:w-[95%]"></div>
                    </div>
                    <Music4 className="w-5 h-5 text-accent animate-pulse" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!projectSource && (
          <div className="p-10 rounded-[2.5rem] bg-accent/5 border border-accent/20 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
            <div className="w-20 h-20 rounded-[2rem] bg-accent/10 flex items-center justify-center text-accent shadow-lg animate-pulse">
              <History className="w-10 h-10" />
            </div>
            <div className="space-y-2 text-center md:text-left">
               <p className="text-xl font-black text-accent tracking-tighter uppercase italic">Melody Conditioning Standby</p>
               <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                 The Evolution Engine is currently in Freestyle Mode. To enable audio-conditioned mutation, upload a master source track in the **Source** tab.
               </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
