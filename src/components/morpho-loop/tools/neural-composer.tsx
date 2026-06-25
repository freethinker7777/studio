"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Music, 
  Sparkles, 
  Zap, 
  RefreshCcw, 
  Waves, 
  Clock, 
  Activity,
  Brain,
  Cpu,
  Save,
  Play,
  Square
} from "lucide-react";
import { composeMusic } from "@/ai/flows/neural-composer";
import { useWorkstation } from "../morpho-shell";
import { cn } from "@/lib/utils";

export function NeuralComposer() {
  const { setProjectSource } = useWorkstation();
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState(30);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleCompose = async () => {
    if (!prompt) return;
    setIsProcessing(true);
    try {
      const output = await composeMusic({ 
        prompt, 
        duration, 
        mood: 'Atmospheric' 
      });
      setResult(output);
      toast({ title: "Composition Success", description: "Your original AI track has been generated." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Composition Fault", description: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  const loadIntoStudio = () => {
    if (!result) return;
    setProjectSource(result.audioDataUri);
    toast({ title: "Studio Loaded", description: "The AI track is now the master source for your project." });
  };

  return (
    <Card className="glass-panel border-white/15 bg-white/[0.01] rounded-[4.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:border-primary/40">
      <CardHeader className="p-8 md:p-20 pb-12 bg-gradient-to-b from-white/[0.05] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-6 mb-2">
               <Music className="w-14 h-14 text-primary neon-pulse" />
               <Badge variant="outline" className="bg-primary/15 text-primary border-primary/25 text-[12px] font-black tracking-[0.5em] px-10 py-4 rounded-full uppercase">Neural Music Composer</Badge>
            </div>
            <CardTitle className="text-5xl md:text-7xl font-headline font-black tracking-tighter uppercase italic leading-none">Create From Text</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-xl md:text-2xl max-w-2xl leading-relaxed">
              Describe the music you want to hear. MorphoLoop will generate an original, variable-length stereo track at 44.1kHz.
            </CardDescription>
          </div>
          
          <div className="hidden lg:flex w-32 h-32 rounded-[4rem] bg-primary/10 items-center justify-center text-primary border border-primary/20 shadow-3xl animate-float">
             <Brain className="w-16 h-16" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8 md:p-20 pt-0 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-6 ml-8">
                 <Activity className="w-6 h-6 text-primary" />
                 <span className="text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Describe your vision</span>
              </div>
              <textarea 
                placeholder="e.g. A serene soundscape of a quiet beach at sunset with soft jazz chords..." 
                value={prompt} 
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-xl md:text-3xl h-48 md:h-64 rounded-[3.5rem] focus:ring-primary/40 transition-all font-medium px-8 md:px-12 py-8 md:py-10 shadow-inner outline-none placeholder:text-muted-foreground/20 resize-none"
              />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-10">
            <div className="p-10 bg-black/40 rounded-[3.5rem] border border-white/5 space-y-8">
               <div className="flex justify-between items-center">
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-4">
                    <Clock className="w-4 h-4" /> Duration
                  </span>
                  <span className="text-2xl font-black text-primary font-mono">{duration}s</span>
               </div>
               <Slider 
                value={[duration]} 
                onValueChange={(v) => setDuration(v[0])} 
                min={5} 
                max={47} 
                step={1}
               />
               <p className="text-[10px] text-muted-foreground text-center uppercase tracking-widest leading-relaxed">
                 AI performs best between 15-30 seconds for rhythmic stability.
               </p>
            </div>

            <Button 
              onClick={handleCompose} 
              disabled={isProcessing || !prompt}
              className="w-full h-28 bg-primary text-primary-foreground font-black text-3xl rounded-[3rem] shadow-glow-primary hover:scale-[1.02] transition-all gap-6 group relative overflow-hidden"
            >
               {isProcessing ? <RefreshCcw className="w-10 h-10 animate-spin" /> : <Zap className="w-10 h-10" />}
               {isProcessing ? "COMPOSING..." : "GENERATE TRACK"}
            </Button>
          </div>
        </div>

        {result && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="p-12 bg-primary/5 border border-primary/20 rounded-[4rem] space-y-10 shadow-3xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
                <div className="flex items-center gap-8">
                   <div className="w-20 h-20 rounded-[2.5rem] bg-primary/20 flex items-center justify-center text-primary border border-primary/20 shadow-2xl">
                      <Waves className="w-10 h-10 animate-pulse" />
                   </div>
                   <div className="space-y-2">
                      <span className="text-[13px] font-black uppercase tracking-[0.5em] text-primary">Neural Composition Report</span>
                      <p className="text-2xl font-black italic text-foreground leading-tight tracking-tight uppercase">"Stable Audio Open 1.0 Signal Secured"</p>
                   </div>
                </div>
                <Button 
                  onClick={loadIntoStudio}
                  className="h-20 px-12 bg-white text-black font-black text-xl rounded-full gap-4 hover:scale-105 transition-all shadow-2xl"
                >
                  <Save className="w-7 h-7" />
                  Load into Studio
                </Button>
              </div>
              
              <div className="p-10 bg-black/60 rounded-[3rem] border border-white/5">
                <p className="text-xl leading-relaxed font-medium text-muted-foreground">
                  {result.compositionReport}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white/[0.03] border border-white/5 rounded-[2rem] flex flex-col items-center justify-center gap-2">
                   <span className="text-[10px] font-black uppercase text-muted-foreground opacity-50">Sample Rate</span>
                   <span className="text-xl font-black font-mono text-primary">{result.technicalStats.sampleRate} Hz</span>
                </div>
                <div className="p-6 bg-white/[0.03] border border-white/5 rounded-[2rem] flex flex-col items-center justify-center gap-2">
                   <span className="text-[10px] font-black uppercase text-muted-foreground opacity-50">Bit Depth</span>
                   <span className="text-xl font-black font-mono text-primary">{result.technicalStats.bitDepth} Bit</span>
                </div>
                <div className="p-6 bg-white/[0.03] border border-white/5 rounded-[2rem] flex flex-col items-center justify-center gap-2">
                   <span className="text-[10px] font-black uppercase text-muted-foreground opacity-50">Channels</span>
                   <span className="text-xl font-black font-mono text-primary">{result.technicalStats.channels === 2 ? 'Stereo' : 'Mono'}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
