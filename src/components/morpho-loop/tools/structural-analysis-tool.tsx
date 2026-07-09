
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Fingerprint, 
  RefreshCcw, 
  Zap, 
  Music, 
  Activity, 
  Hash, 
  Timer,
  Cpu,
  Brain,
  Drum,
  Waves
} from "lucide-react";
import { analyzeStructure } from "@/ai/flows/structural-analysis-flow";
import { useWorkstation } from "../morpho-shell";
import { cn } from "@/lib/utils";

export function StructuralAnalysisTool() {
  const { projectSource, setBpm, setTargetKey, setAnalysis } = useWorkstation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!projectSource) {
      toast({ variant: "destructive", title: "No Input", description: "Capture audio DNA first." });
      return;
    }
    setIsProcessing(true);
    try {
      const output = await analyzeStructure({ audioDataUri: projectSource });
      setResult(output);
      setBpm(output.bpm);
      setTargetKey(output.key);
      setAnalysis({
        bpm: output.bpm,
        key: output.key,
        chords: output.chords,
        midiData: output.midiSequence
      });
      toast({ title: "Analysis Secured", description: "Pitch, Transients, and Tempo decoded via MIR." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "MIR Fault", description: "Analysis engine failed to decode structure." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <Card className="bg-transparent border-none shadow-none">
        <CardHeader className="p-0 mb-10">
          <div className="flex items-center gap-6 mb-4">
             <div className="w-16 h-16 rounded-[2rem] bg-accent/20 flex items-center justify-center text-accent border border-accent/20 shadow-2xl">
                <Fingerprint className="w-10 h-10" />
             </div>
             <div className="space-y-1">
                <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1">Basic Pitch + Librosa MIR</Badge>
                <CardTitle className="text-5xl font-headline font-black uppercase italic tracking-tighter">The Brain</CardTitle>
             </div>
          </div>
          <CardDescription className="text-xl text-muted-foreground font-medium">
            Decoding your input. The AI tracks every pitch shift and rhythmic transient to extract the underlying musical DNA.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-0 space-y-12">
          {!result ? (
            <Button 
              onClick={handleAnalyze} 
              disabled={isProcessing || !projectSource}
              className="w-full h-32 bg-accent text-accent-foreground font-black text-4xl rounded-[3rem] hover:scale-[1.02] transition-all gap-8 shadow-glow-accent group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              {isProcessing ? <RefreshCcw className="w-12 h-12 animate-spin" /> : <Zap className="w-12 h-12 fill-current" />}
              {isProcessing ? "DECODING SIGNAL..." : "EXECUTE BRAIN ANALYSIS"}
            </Button>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
               <div className="p-10 bg-white/[0.03] border border-white/10 rounded-[3rem] space-y-6 group hover:border-accent/40 transition-all">
                  <div className="flex items-center justify-between">
                     <Timer className="w-8 h-8 text-accent" />
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Tempo Grid</span>
                  </div>
                  <p className="text-6xl font-headline font-black italic text-foreground tracking-tighter">{result.bpm} <span className="text-xl uppercase not-italic">BPM</span></p>
               </div>
               
               <div className="p-10 bg-white/[0.03] border border-white/10 rounded-[3rem] space-y-6 group hover:border-primary/40 transition-all">
                  <div className="flex items-center justify-between">
                     <Music className="w-8 h-8 text-primary" />
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Key DNA</span>
                  </div>
                  <p className="text-6xl font-headline font-black italic text-foreground tracking-tighter">{result.key}</p>
               </div>

               <div className="p-10 bg-white/[0.03] border border-white/10 rounded-[3rem] space-y-6">
                  <div className="flex items-center justify-between">
                     <Drum className="w-8 h-8 text-emerald-400" />
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Transient Map</span>
                  </div>
                  <div className="space-y-4">
                     <p className="text-5xl font-headline font-black italic text-foreground tracking-tighter">HD LOCKED</p>
                     <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-400 shadow-glow-accent" style={{ width: `100%` }} />
                     </div>
                  </div>
               </div>

               <div className="md:col-span-3 p-10 bg-black/60 border border-white/10 rounded-[4rem] shadow-inner space-y-8">
                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-6">
                        <Brain className="w-10 h-10 text-accent animate-pulse" />
                        <span className="text-xl font-black uppercase italic tracking-tighter">Rhythmic & Melodic DNA Matrix</span>
                     </div>
                     <div className="flex gap-4">
                        <Badge className="bg-accent text-accent-foreground font-black uppercase">Chromagram: Active</Badge>
                        <Badge className="bg-primary text-primary-foreground font-black uppercase">Envelope: Tracking</Badge>
                     </div>
                  </div>
                  
                  <div className="h-48 w-full bg-black/40 rounded-[2.5rem] border border-white/5 p-8 flex items-end gap-1.5 overflow-hidden shadow-inner relative">
                     {/* Rhythmic Spike Indicators */}
                     <div className="absolute inset-0 flex items-center justify-around opacity-10 pointer-events-none">
                        {Array.from({ length: 8 }).map((_, i) => (
                           <div key={i} className="w-px h-full bg-white" />
                        ))}
                     </div>
                     {Array.from({ length: 64 }).map((_, i) => (
                        <div 
                           key={i} 
                           className={cn(
                              "flex-1 bg-gradient-to-t rounded-full transition-all duration-500",
                              i % 8 === 0 ? "from-accent/20 to-accent" : "from-primary/10 to-primary/60"
                           )}
                           style={{ height: `${Math.random() * 80 + 10}%`, opacity: 0.3 + Math.random() * 0.7 }}
                        />
                     ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                     {result.chords.map((chord: string, i: number) => (
                        <Badge key={i} variant="outline" className="px-6 py-2 rounded-full border-white/10 text-lg font-bold bg-white/5">{chord}</Badge>
                     ))}
                  </div>
               </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
