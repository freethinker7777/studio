"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Sparkles, 
  Zap, 
  RefreshCcw, 
  Waves, 
  Activity,
  Cpu,
  Brain,
  Link,
  Target
} from "lucide-react";
import { generateLoopVariations } from "@/ai/flows/generate-loop-variations";
import { useWorkstation } from "../morpho-shell";
import { cn } from "@/lib/utils";

export function BackingTrackGen() {
  const { analysis, projectSource, setSessionStems, sessionStems } = useWorkstation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [prompt, setPrompt] = useState("Professional cinematic orchestral backing with deep sub-bass");
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!analysis || !projectSource) {
      toast({ variant: "destructive", title: "Missing Constraints", description: "Signal Analysis (Step 2) is required for conditioning." });
      return;
    }
    setIsProcessing(true);
    try {
      const result = await generateLoopVariations({
        loopDescription: `Source DNA: ${analysis.key} @ ${analysis.bpm} BPM. Detected Chords: ${analysis.chords.join(', ')}.`,
        loopAudioDataUri: projectSource,
        variationStyleDescription: `Generate a cohesive high-fidelity backing track in the style of ${prompt}. Respect the melody-conditioning vector.`
      });

      const newStem = {
        id: 'backing-' + Date.now(),
        name: 'AI Backing',
        type: 'other',
        audioData: result.variations[0].audioDataUriPlaceholder,
        color: 'accent' as const
      };

      setSessionStems([...sessionStems, newStem]);
      toast({ title: "Backing Track Generated", description: "Autoregressive generation complete. Backing track is locked to your melody DNA." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Generation Fault", description: "Conditioned engine failed to synthesize audio tokens." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <Card className="glass-panel border-white/10 bg-black/40 rounded-[4rem] overflow-hidden shadow-2xl">
        <CardHeader className="p-12 md:p-20 pb-10 bg-gradient-to-b from-white/[0.03] to-transparent">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                 <Sparkles className="w-16 h-16 text-accent neon-pulse-accent" />
                 <Badge variant="outline" className="bg-accent/15 text-accent border-accent/20 text-[11px] font-black uppercase tracking-[0.5em] px-6 py-2 rounded-full">MusicGen-Melody Architecture</Badge>
              </div>
              <CardTitle className="text-6xl font-headline font-black uppercase italic tracking-tighter">Neural Generation</CardTitle>
              <CardDescription className="text-2xl text-muted-foreground max-w-2xl font-medium leading-tight">
                Generative backing tracks conditioned on your extracted MIDI, Key, and BPM.
              </CardDescription>
            </div>
            
            <div className="flex items-center gap-8 p-10 bg-accent/10 border border-accent/20 rounded-[3rem] animate-float">
               <div className="w-3 h-3 rounded-full bg-accent neon-pulse-accent" />
               <div className="flex flex-col">
                  <span className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em]">Conditioning</span>
                  <span className="text-2xl font-black text-accent tracking-tighter uppercase italic">{analysis ? "DNA Lock: ON" : "DNA Lock: OFF"}</span>
               </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-12 md:p-20 pt-0 space-y-16">
          <div className="space-y-8">
            <div className="flex items-center gap-6 ml-6">
               <Target className="w-6 h-6 text-accent" />
               <span className="text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Backing Style Instructions</span>
            </div>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-48 bg-white/5 border border-white/10 rounded-[3rem] p-12 text-2xl font-medium focus:ring-accent/40 shadow-inner resize-none outline-none"
              placeholder="Describe the mood and instruments for your backing track..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
             <div className="p-8 bg-black/40 rounded-[3rem] border border-white/5 flex items-center gap-8">
                <Link className="w-10 h-10 text-muted-foreground opacity-30" />
                <div className="flex-1 space-y-1">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Neural Tokenizer</p>
                   <p className="text-xl font-black uppercase italic tracking-tighter">EnCodec 44.1kHz</p>
                </div>
                <Badge className="bg-white/5 text-muted-foreground border-white/10">Active</Badge>
             </div>
             <div className="p-8 bg-black/40 rounded-[3rem] border border-white/5 flex items-center gap-8">
                <Brain className="w-10 h-10 text-muted-foreground opacity-30" />
                <div className="flex-1 space-y-1">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Transformer Mode</p>
                   <p className="text-xl font-black uppercase italic tracking-tighter">Autoregressive</p>
                </div>
                <Badge className="bg-white/5 text-muted-foreground border-white/10">Active</Badge>
             </div>
          </div>

          <Button 
            onClick={handleGenerate} 
            disabled={isProcessing || !analysis}
            className="w-full h-32 bg-accent text-accent-foreground font-black text-4xl rounded-[4rem] hover:scale-[1.01] transition-all gap-8 shadow-glow-accent relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            {isProcessing ? <RefreshCcw className="w-14 h-14 animate-spin" /> : <Zap className="w-14 h-14 fill-current" />}
            {isProcessing ? "SYNTHESIZING TOKENS..." : "GENERATE BACKING"}
          </Button>

          {!analysis && (
            <div className="p-16 rounded-[4rem] bg-accent/5 border border-accent/20 flex items-center gap-12 animate-pulse">
               <Activity className="w-16 h-16 text-accent" />
               <div className="space-y-2">
                  <p className="text-3xl font-black text-accent tracking-tighter uppercase italic">Conditioning Missing</p>
                  <p className="text-lg text-muted-foreground font-medium uppercase tracking-widest">Execute structural analysis in Step 2 to enable melody DNA locking.</p>
               </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
