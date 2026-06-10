
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Brain, Sparkles, RefreshCcw, Save, History, Music } from "lucide-react";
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
      toast({ variant: "destructive", title: "Missing Context", description: "Upload a source track first to inform the AI." });
      return;
    }

    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `A ${genre} track with a ${mood} vibe at ${bpm} BPM.`,
        loopAudioDataUri: projectSource,
        variationStyleDescription: `Expand on the current ${genre} structure. Create unique rhythmic mutations that "learn" from professional standards in this genre.`
      });
      
      setVariations(result.variations);
      
      // Log for learning
      if (user && db) {
        addDoc(collection(db, "users", user.uid, "history"), {
          userId: user.uid,
          prompt: `Regenerate for ${genre}/${mood}`,
          resultDescription: result.variations[0].description,
          contextGenre: genre,
          contextMood: mood,
          createdAt: serverTimestamp()
        });
      }

      toast({ title: "Mutations Generated", description: "The AI has crafted unique variations specific to your track's context." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Generation Failed", description: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-primary/20 bg-gradient-to-br from-card to-primary/5">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-xl flex items-center gap-2">
              <Brain className="w-6 h-6 text-primary" />
              Adaptive Groove Engine
            </CardTitle>
            <CardDescription className="text-xs">Context-aware loop mutation that learns from your session history.</CardDescription>
          </div>
          <Badge variant="outline" className="border-primary/40 text-primary text-[10px] uppercase font-bold tracking-widest bg-primary/5">
            Learning Mode Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase text-muted-foreground">Master Genre</span>
            <Input 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)} 
              className="bg-white/5 border-white/10 text-xs h-9" 
              placeholder="e.g. Neo-Soul"
            />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase text-muted-foreground">Desired Energy</span>
            <Input 
              value={mood} 
              onChange={(e) => setMood(e.target.value)} 
              className="bg-white/5 border-white/10 text-xs h-9" 
              placeholder="e.g. Ambient"
            />
          </div>
        </div>

        <Button 
          onClick={handleRegenerate} 
          disabled={isProcessing} 
          className="w-full h-12 bg-primary text-primary-foreground font-bold shadow-lg hover:scale-[1.01] transition-all"
        >
          {isProcessing ? (
            <RefreshCcw className="w-5 h-5 animate-spin mr-2" />
          ) : (
            <Sparkles className="w-5 h-5 mr-2" />
          )}
          {isProcessing ? "Architecting Unique Patterns..." : "Regenerate Contextual Loops"}
        </Button>

        {variations.length > 0 && (
          <div className="space-y-3 pt-4 animate-in fade-in slide-in-from-bottom-2">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
              <History className="w-3 h-3" /> Evolved Variations
            </h4>
            <div className="grid gap-3">
              {variations.map((v, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-primary tracking-tight">Variation {i + 1}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Save className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">{v.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-[8px] bg-black/20 border-white/10 font-mono">
                      {v.harmonicAnalysis.split(',')[0]}
                    </Badge>
                    <Badge variant="outline" className="text-[8px] bg-black/20 border-white/10 font-mono">
                      {v.midiSequenceDescription.split(',')[0]}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!projectSource && (
          <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20 flex items-center gap-3">
            <Music className="w-5 h-5 text-destructive" />
            <span className="text-[10px] font-bold text-destructive uppercase">Warning: No Source Loaded. Generation will be generic.</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
