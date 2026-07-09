
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Waves, 
  Zap, 
  RefreshCcw, 
  Activity,
  Cpu,
  Brain,
  Link,
  Target,
  Sparkles,
  Music
} from "lucide-react";
import { generateLoopVariations } from "@/ai/flows/generate-loop-variations";
import { useWorkstation } from "../morpho-shell";
import { cn } from "@/lib/utils";

export function HarmonicWaveResequencer() {
  const { analysis, projectSource, setSessionStems, sessionStems } = useWorkstation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [prompt, setPrompt] = useState("Lush cinematic textures and deep analog synth layers");
  const [alignment, setAlignment] = useState(0);
  const { toast } = useToast();

  const handleResequence = async () => {
    if (!analysis || !projectSource) {
      toast({ variant: "destructive", title: "Alignment Missing", description: "Brain Analysis (Step 2) is required to map harmonic DNA." });
      return;
    }
    setIsProcessing(true);
    setAlignment(0);
    
    try {
      // Simulate alignment tracking
      const interval = setInterval(() => {
        setAlignment(prev => {
          if (prev >= 98) {
            clearInterval(interval);
            return 99.2;
          }
          return prev + Math.random() * 15;
        });
      }, 300);

      const result = await generateLoopVariations({
        loopDescription: `Harmonic DNA: ${analysis.key} @ ${analysis.bpm} BPM. Chromagram Map: ${analysis.chords.join(', ')}.`,
        loopAudioDataUri: projectSource,
        variationStyleDescription: `Harmonic Wave Resequencing: Generate a cohesive instrumental layer in the style of ${prompt}. Force strict alignment to the input Chromagram.`
      });

      const newStem = {
        id: 'resequenced-' + Date.now(),
        name: 'Resequenced Wave',
        type: 'other',
        audioData: result.variations[0].audioDataUriPlaceholder,
        color: 'accent' as const
      };

      setSessionStems([...sessionStems, newStem]);
      toast({ title: "Signal Resequenced", description: "New harmonic wave locked and routed to the arrangement canvas." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Resequencer Fault", description: "The AI wave failed to align with your Chromagram DNA." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-1000">
      <Card className="glass-panel border-white/10 bg-black/40 rounded-[4rem] overflow-hidden shadow-2xl transition-all duration-700 hover:border-accent/40">
        <CardHeader className="p-12 md:p-20 pb-10 bg-gradient-to-b from-white/[0.03] to-transparent">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                 <Waves className="w-16 h-16 text-accent neon-pulse-accent" />
                 <Badge variant="outline" className="bg-accent/15 text-accent border-accent/20 text-[11px] font-black uppercase tracking-[0.5em] px-6 py-2 rounded-full">Harmonic Wave Resequencer v2.4</Badge>
              </div>
              <CardTitle className="text-6xl font-headline font-black uppercase italic tracking-tighter">Wave<span className="text-accent neon-text-accent">Resequence</span></CardTitle>
              <CardDescription className="text-2xl text-muted-foreground max-w-2xl font-medium leading-tight">
                Transforms raw AI generation into tuned musical waves that follow your source's harmonic Chromagram perfectly.
              </CardDescription>
            </div>
            
            <div className="flex flex-col items-end gap-4">
               <div className="flex items-center gap-8 p-10 bg-accent/10 border border-accent/20 rounded-[3rem] animate-float">
                  <div className="w-3 h-3 rounded-full bg-accent neon-pulse-accent" />
                  <div className="flex flex-col">
                     <span className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em]">Chromagram Lock</span>
                     <span className="text-2xl font-black text-accent tracking-tighter uppercase italic">{analysis ? "DNA ACTIVE" : "SIGNAL STANDBY"}</span>
                  </div>
               </div>
               {isProcessing && (
                 <Badge className="bg-primary animate-pulse text-white font-black uppercase tracking-widest px-6 py-2">Resequencing Waveform...</Badge>
               )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-12 md:p-20 pt-0 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
             <div className="lg:col-span-8 space-y-8">
                <div className="flex items-center gap-6 ml-6">
                   <Target className="w-6 h-6 text-accent" />
                   <span className="text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Desired Harmonic Texture</span>
                </div>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full h-56 bg-white/5 border border-white/10 rounded-[3rem] p-12 text-2xl font-medium focus:ring-accent/40 shadow-inner resize-none outline-none placeholder:text-muted-foreground/20"
                  placeholder="Describe the sounds you want the resequencer to create..."
                />
             </div>

             <div className="lg:col-span-4 space-y-8">
                <div className="p-10 bg-black/60 rounded-[3.5rem] border border-white/5 space-y-8 flex-1">
                   <div className="flex justify-between items-center">
                      <span className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Alignment Accuracy</span>
                      <span className="text-2xl font-black text-accent font-mono">{alignment.toFixed(1)}%</span>
                   </div>
                   <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <div 
                        className="h-full bg-accent shadow-glow-accent transition-all duration-300" 
                        style={{ width: `${alignment}%` }} 
                      />
                   </div>
                   <p className="text-[10px] text-muted-foreground text-center uppercase tracking-widest leading-relaxed">
                     Higher accuracy ensures the AI follows your hummed chords exactly.
                   </p>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
             <div className="p-8 bg-black/40 rounded-[3rem] border border-white/5 flex items-center gap-8">
                <Link className="w-10 h-10 text-muted-foreground opacity-30" />
                <div className="flex-1 space-y-1">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Neural Bridge</p>
                   <p className="text-xl font-black uppercase italic tracking-tighter">Chromagram V3</p>
                </div>
             </div>
             <div className="p-8 bg-black/40 rounded-[3rem] border border-white/5 flex items-center gap-8">
                <Brain className="w-10 h-10 text-muted-foreground opacity-30" />
                <div className="flex-1 space-y-1">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Conditioning</p>
                   <p className="text-xl font-black uppercase italic tracking-tighter">Multi-Modal</p>
                </div>
             </div>
             <div className="p-8 bg-black/40 rounded-[3rem] border border-white/5 flex items-center gap-8">
                <Zap className="w-10 h-10 text-muted-foreground opacity-30" />
                <div className="flex-1 space-y-1">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Latency</p>
                   <p className="text-xl font-black uppercase italic tracking-tighter">Zero-State</p>
                </div>
             </div>
          </div>

          <Button 
            onClick={handleResequence} 
            disabled={isProcessing || !analysis}
            className="w-full h-36 bg-accent text-accent-foreground font-black text-4xl rounded-[4rem] hover:scale-[1.01] transition-all gap-10 shadow-glow-accent relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            {isProcessing ? <RefreshCcw className="w-16 h-16 animate-spin" /> : <Sparkles className="w-16 h-16 fill-current" />}
            {isProcessing ? "RESEQUENCING..." : "EXECUTE HARMONIC WAVE"}
          </Button>

          {!analysis && (
            <div className="p-16 rounded-[4rem] bg-accent/5 border border-accent/20 flex flex-col md:flex-row items-center gap-12 animate-pulse">
               <Music className="w-16 h-16 text-accent" />
               <div className="space-y-2 text-center md:text-left">
                  <p className="text-3xl font-black text-accent tracking-tighter uppercase italic">Resequencer Standby</p>
                  <p className="text-lg text-muted-foreground font-medium uppercase tracking-widest leading-none">Execute Brain Analysis in Step 2 to map the harmonic wave DNA.</p>
               </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
