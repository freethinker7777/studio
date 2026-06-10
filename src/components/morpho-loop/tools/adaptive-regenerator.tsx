
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Brain, Sparkles, RefreshCcw, Save, History, Music, Wand2 } from "lucide-react";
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
  const [mood, setMood] = useState("Energetic");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleRegenerate = async () => {
    if (!projectSource) {
      toast({ variant: "destructive", title: "Context Missing", description: "Upload a track first so the AI can learn your style." });
      return;
    }

    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A ${genre} track with a ${mood} vibe at ${bpm} BPM.`,
        loopAudioDataUri: projectSource,
        variationStyleDescription: `Create unique rhythmic variations that master the ${genre} sound profile with a ${mood} energy.`
      });
      
      setVariations(result.variations);
      
      if (user && db) {
        addDoc(collection(db, "users", user.uid, "history"), {
          userId: user.uid,
          prompt: `Unique regeneration for ${genre}`,
          resultDescription: result.variations[0].description,
          contextGenre: genre,
          contextMood: mood,
          createdAt: serverTimestamp()
        });
      }

      toast({ title: "Music Evolved", description: "The AI has generated 3 unique variations aligned with your track." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Snag in Engine", description: "Could not regenerate at this moment." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.01] rounded-[2rem] overflow-hidden">
      <CardHeader className="p-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <Brain className="w-7 h-7 text-accent" />
              Adaptive Groove Engine
            </CardTitle>
            <CardDescription className="text-sm">Context-aware loop mutation that masters your production style.</CardDescription>
          </div>
          <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full">
            Learning Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-8 pt-0 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Genre Target</span>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-black/20 border-white/5 text-sm h-12 rounded-xl focus:ring-accent/50" 
              placeholder="e.g. Neo-Soul"
            />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Vibe / Energy</span>
            <Input 
              value={mood} 
              onChange={(e) => setMood(e.target.value)} 
              className="bg-black/20 border-white/5 text-sm h-12 rounded-xl focus:ring-accent/50" 
              placeholder="e.g. Ambient Chill"
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-16 bg-accent text-accent-foreground font-bold text-lg rounded-2xl shadow-[0_20px_40px_rgba(102,153,255,0.2)] hover:scale-[1.01] transition-all"
        >
          {isProcessing ? (
            <RefreshCcw className="w-6 h-6 animate-spin mr-3" />
          ) : (
            <Wand2 className="w-6 h-6 mr-3" />
          )}
          {isProcessing ? "Evolving Music..." : "Regenerate Unique Patterns"}
        </Button>

        {variations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 animate-in fade-in slide-in-from-bottom-4">
            {variations.map((v, i) => (
              <Card key={i} className="bg-white/5 border-white/5 hover:border-accent/20 transition-all group rounded-2xl p-5">
                <div className="flex justify-between items-start mb-4">
                  <Badge variant="outline" className="text-[9px] font-bold bg-accent/10 border-accent/20 text-accent">VAR_{i + 1}</Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Save className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed h-12 overflow-hidden mb-4">{v.description}</p>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-[8px] bg-black/40 border-white/5 font-mono truncate max-w-full">
                    {v.harmonicAnalysis.split(',')[0]}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!projectSource && (
          <div className="p-6 rounded-2xl bg-destructive/5 border border-destructive/20 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive">
              <Music className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-destructive/80 leading-snug">No master source loaded. Regeneration will be generic until a track is uploaded.</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
