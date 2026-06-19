"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, RefreshCcw, Save, Wand2, Zap, History, Music } from "lucide-react";
import { generateLoopVariations } from "@/ai/flows/generate-loop-variations";
import { useWorkstation } from "../morpho-shell";
import { useAuth, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { cn } from "@/lib/utils";

export function AdaptiveRegenerator() {
  const { projectSource, bpm } = useWorkstation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [variations, setVariations] = useState<any[]>([]);
  const [genre, setGenre] = useState("Techno");
  const [mood, setMood] = useState("Ethereal");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleRegenerate = async () => {
    if (!projectSource) {
      toast({ variant: "destructive", title: "Reference Missing", description: "Upload a track in the Source tab so the engine can learn your track DNA." });
      return;
    }

    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A high-fidelity ${genre} track at ${bpm} BPM with a ${mood} atmosphere.`,
        loopAudioDataUri: projectSource,
        variationStyleDescription: `Generate three unique, high-fidelity ${genre} mutations that capture the ${mood} energy and Micro-timing of the original reference.`
      });
      
      setVariations(result.variations);
      
      if (user && db) {
        addDoc(collection(db, "users", user.uid, "history"), {
          userId: user.uid,
          prompt: `Evolution Blueprint: ${genre}`,
          resultDescription: result.variations[0].description,
          contextGenre: genre,
          contextMood: mood,
          createdAt: serverTimestamp()
        });
      }

      toast({ title: "Musical DNA Evolved", description: "Successfully generated 3 unique variations aligned with your track." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Evolution Failure", description: "The neural engine was unable to architect unique variations. Please retry." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.01] rounded-[2.5rem] overflow-hidden shadow-2xl">
      <CardHeader className="p-10 pb-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-3xl font-headline font-black flex items-center gap-4 uppercase tracking-tighter">
              <Wand2 className="w-8 h-8 text-accent neon-pulse" />
              Evolution Engine
            </CardTitle>
            <CardDescription className="text-muted-foreground font-medium">Unique, context-aware loop mutation that masters your specific track DNA.</CardDescription>
          </div>
          <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 text-[10px] uppercase font-bold tracking-widest px-5 py-2 rounded-full">
            ADAPTIVE LEARNING ACTIVE
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-10 pt-4 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Genre Spectrum</span>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-white/5 border-white/10 text-sm h-14 rounded-2xl focus:ring-accent/50 transition-all font-bold" 
              placeholder="e.g. Cyber-Jazz"
            />
          </div>
          <div className="space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Atmospheric Vibe</span>
            <Input 
              value={mood} 
              onChange={(e) => setMood(e.target.value)} 
              className="bg-white/5 border-white/10 text-sm h-14 rounded-2xl focus:ring-accent/50 transition-all font-bold" 
              placeholder="e.g. Gritty & Expansive"
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-20 bg-accent text-accent-foreground font-black text-xl rounded-[1.5rem] shadow-[0_20px_60px_rgba(6,182,212,0.3)] hover:scale-[1.01] transition-all gap-4"
        >
          {isProcessing ? (
            <RefreshCcw className="w-7 h-7 animate-spin" />
          ) : (
            <Sparkles className="w-7 h-7 fill-current" />
          )}
          {isProcessing ? "ARCHITECTING UNIQUE DNA..." : "EXECUTE REGENERATION"}
        </Button>

        {variations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {variations.map((v, i) => (
              <Card key={i} className="bg-white/5 border-white/10 hover:border-accent/40 transition-all group rounded-3xl p-6 shadow-xl hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6">
                  <Badge variant="outline" className="text-[10px] font-black bg-accent/10 border-accent/20 text-accent tracking-widest px-3">VAR_{i + 1}</Badge>
                  <Button variant="ghost" size="icon" className="h-10 w-10 opacity-0 group-hover:opacity-100 transition-all rounded-full hover:bg-accent/20 text-accent">
                    <Save className="w-5 h-5" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed h-16 overflow-hidden mb-6">{v.description}</p>
                <div className="flex items-center gap-2">
                   <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-accent w-3/4 rounded-full opacity-60"></div>
                   </div>
                   <Music className="w-3 h-3 text-accent/40" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {!projectSource && (
          <div className="p-8 rounded-[2.5rem] bg-destructive/5 border border-destructive/20 flex items-center gap-6">
            <div className="w-16 h-16 rounded-3xl bg-destructive/10 flex items-center justify-center text-destructive">
              <History className="w-8 h-8" />
            </div>
            <div className="space-y-1">
               <p className="text-base font-black text-destructive tracking-tight uppercase">Reference DNA Required</p>
               <p className="text-xs text-muted-foreground leading-snug">The Evolution Engine requires an uploaded track to seed its learning model. Please import a source track first.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}