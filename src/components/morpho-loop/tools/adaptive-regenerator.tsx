"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Brain, Sparkles, RefreshCcw, Save, Music, Wand2, Zap, History } from "lucide-react";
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
  const [mood, setMood] = useState("Futuristic");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleRegenerate = async () => {
    if (!projectSource) {
      toast({ variant: "destructive", title: "Missing Master Context", description: "Upload a project file first so the AI can learn your style." });
      return;
    }

    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A professional ${genre} track with a ${mood} vibe at ${bpm} BPM.`,
        loopAudioDataUri: projectSource,
        variationStyleDescription: `Generate unique, radio-ready loop variations that push the boundaries of ${genre} with a ${mood} sonic profile.`
      });
      
      setVariations(result.variations);
      
      if (user && db) {
        addDoc(collection(db, "users", user.uid, "history"), {
          userId: user.uid,
          prompt: `Adaptive Evolution: ${genre}`,
          resultDescription: result.variations[0].description,
          contextGenre: genre,
          contextMood: mood,
          createdAt: serverTimestamp()
        });
      }

      toast({ title: "Musical Evolution Complete", description: "Three unique pattern variations have been architected based on your style." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Evolution snag", description: "The adaptive engine encountered a temporal error. Please retry." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.01] rounded-[2.5rem] overflow-hidden">
      <CardHeader className="p-10 pb-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-3xl font-headline font-black flex items-center gap-4">
              <Wand2 className="w-8 h-8 text-accent neon-pulse" />
              Evolution Engine
            </CardTitle>
            <CardDescription className="text-muted-foreground font-medium">Context-aware loop mutation that masters your production DNA.</CardDescription>
          </div>
          <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 text-[10px] uppercase font-bold tracking-[0.2em] px-5 py-2 rounded-full">
            NEURAL LEARNING ACTIVE
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-10 pt-4 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Genre Blueprint</span>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-white/5 border-white/10 text-sm h-14 rounded-2xl focus:ring-accent/50 transition-all" 
              placeholder="e.g. Cyberpunk House"
            />
          </div>
          <div className="space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Vibe Energy</span>
            <Input 
              value={mood} 
              onChange={(e) => setMood(e.target.value)} 
              className="bg-white/5 border-white/10 text-sm h-14 rounded-2xl focus:ring-accent/50 transition-all" 
              placeholder="e.g. Melancholic & Vast"
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-20 bg-accent text-accent-foreground font-black text-xl rounded-2xl shadow-[0_20px_50px_rgba(6,182,212,0.3)] hover:scale-[1.01] transition-all gap-3"
        >
          {isProcessing ? (
            <RefreshCcw className="w-6 h-6 animate-spin" />
          ) : (
            <Sparkles className="w-6 h-6 fill-current" />
          )}
          {isProcessing ? "MORPHING DATA..." : "EVOLVE PATTERNS"}
        </Button>

        {variations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {variations.map((v, i) => (
              <Card key={i} className="bg-white/5 border-white/10 hover:border-accent/40 transition-all group rounded-[2rem] p-6 shadow-xl hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6">
                  <Badge variant="outline" className="text-[10px] font-black bg-accent/10 border-accent/20 text-accent tracking-widest">VARIATION_{i + 1}</Badge>
                  <Button variant="ghost" size="icon" className="h-10 w-10 opacity-0 group-hover:opacity-100 transition-all rounded-full hover:bg-white/10">
                    <Save className="w-5 h-5 text-accent" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed h-16 overflow-hidden mb-6">{v.description}</p>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-[9px] bg-black/40 border-white/5 font-mono uppercase tracking-tighter">
                    {v.harmonicAnalysis.split(',')[0]}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!projectSource && (
          <div className="p-8 rounded-[2rem] bg-destructive/5 border border-destructive/20 flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center text-destructive">
              <History className="w-7 h-7" />
            </div>
            <div className="space-y-1">
               <p className="text-sm font-black text-destructive tracking-tight uppercase">Master Source Missing</p>
               <p className="text-xs text-muted-foreground leading-snug">The Evolution Engine requires a master audio source to learn your project's DNA before generating unique variations.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}