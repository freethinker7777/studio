
"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { 
  LayoutGrid, 
  Sparkles, 
  Zap, 
  Target, 
  Music, 
  Mic2, 
  History,
  Cpu,
  RefreshCcw,
  Volume2,
  Settings2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkstation } from "../morpho-shell";
import { harmonizeAndRekeyTrack } from "@/ai/flows/harmonize-and-rekey-track";

const mockPads = Array.from({ length: 16 }).map((_, i) => ({
  id: i + 1,
  name: `Pad_${(i + 1).toString().padStart(2, '0')}`,
  color: i % 4 === 0 ? "primary" : (i % 2 === 0 ? "accent" : "muted-foreground"),
  sample: null
}));

export function PerformanceView() {
  const { isRecording, setIsRecording, bpm, targetKey } = useWorkstation();
  const [activePad, setActivePad] = useState<number | null>(null);
  const [isSyncing, setIsSyncing] = useState<number | null>(null);
  const { toast } = useToast();

  const handlePadTrigger = (id: number) => {
    setActivePad(id);
    // Mimic hardware trigger logic
    setTimeout(() => setActivePad(null), 120);
  };

  const handleSmartSync = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSyncing(id);
    try {
      // Simulate AI Sync to project DNA
      await harmonizeAndRekeyTrack({
        audioDataUri: "data:audio/wav;base64,...", // Placeholder
        targetKey: targetKey,
        harmonizationStyle: "Align strictly to project tempo and root frequency."
      });
      
      toast({ 
        title: "Neural Sync Complete", 
        description: `Pad_${id} aligned to ${bpm} BPM and ${targetKey} Key.` 
      });
    } catch (err) {
      toast({ variant: "destructive", title: "Sync Fault", description: "The neural engine could not align spectral data." });
    } finally {
      setIsSyncing(null);
    }
  };

  return (
    <div className="flex flex-col gap-10 h-full max-w-7xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Dynamic Performance Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-10 border-b border-white/10">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className={cn("w-3.5 h-3.5 rounded-full", isRecording ? "bg-destructive animate-pulse" : "bg-accent neon-pulse-accent")} />
             <span className="text-[12px] font-black uppercase tracking-[0.6em] text-accent/90">
               {isRecording ? "Capture Active" : "Performance Engine Online"}
             </span>
          </div>
          <h2 className="text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Freestyle<span className="text-primary neon-text-primary">Hub</span>
          </h2>
          <p className="text-muted-foreground text-2xl font-medium tracking-tight max-w-3xl">
            MPC-inspired neural performance. Play, capture, and align musical DNA in real-time.
          </p>
        </div>
        
        <div className="flex gap-4">
           <Button 
              size="lg" 
              onClick={() => setIsRecording(!isRecording)}
              className={cn(
                "h-24 px-12 rounded-[2.5rem] font-black text-xl transition-all gap-4 border-2 shadow-2xl",
                isRecording 
                  ? "bg-destructive text-white border-destructive/50 hover:bg-destructive/80" 
                  : "bg-background border-white/15 text-foreground hover:bg-white/5"
              )}
           >
              <Mic2 className={cn("w-7 h-7", isRecording && "animate-bounce")} />
              {isRecording ? "STOP CAPTURE" : "RECORD PERFORMANCE"}
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 flex-1 pb-24">
        {/* Performance Grid */}
        <div className="lg:col-span-7 flex flex-col gap-8">
           <Card className="glass-panel p-12 bg-black/60 rounded-[4rem] border-white/10 shadow-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
              <div className="grid grid-cols-4 gap-8 aspect-square relative z-10">
                 {mockPads.map((pad) => (
                   <button
                     key={pad.id}
                     onMouseDown={() => handlePadTrigger(pad.id)}
                     className={cn(
                       "group relative rounded-[2.5rem] border-2 transition-all duration-100 flex flex-col items-center justify-end p-6 select-none overflow-hidden",
                       activePad === pad.id 
                        ? "bg-primary text-primary-foreground border-primary scale-95 shadow-glow-primary" 
                        : "bg-white/[0.03] border-white/5 hover:border-white/20 hover:bg-white/[0.06]",
                       pad.color === 'primary' && activePad !== pad.id && "hover:border-primary/40",
                       pad.color === 'accent' && activePad !== pad.id && "hover:border-accent/40"
                     )}
                   >
                     <div className="absolute top-4 left-6 flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold opacity-30">{(17 - pad.id).toString().padStart(2, '0')}</span>
                        {isSyncing === pad.id && <RefreshCcw className="w-3.5 h-3.5 animate-spin text-accent" />}
                     </div>
                     
                     <span className="font-black text-[13px] uppercase tracking-tighter mb-4">{pad.name}</span>
                     
                     <div 
                        onClick={(e) => handleSmartSync(pad.id, e)}
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all shadow-lg"
                        title="AI Smart Sync"
                     >
                        <Sparkles className="w-5 h-5" />
                     </div>
                     
                     {activePad === pad.id && (
                       <div className="absolute inset-0 bg-white/20 animate-ping pointer-events-none" />
                     )}
                   </button>
                 ))}
              </div>
           </Card>
        </div>

        {/* performance Sidebar / HUD */}
        <div className="lg:col-span-5 flex flex-col gap-10">
           <Card className="glass-panel p-10 bg-white/[0.02] border-white/10 rounded-[3.5rem] space-y-10 shadow-2xl">
              <div className="flex items-center gap-6">
                 <Cpu className="w-10 h-10 text-primary" />
                 <div className="flex flex-col">
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground">Neural Controller</span>
                    <span className="text-3xl font-black italic uppercase tracking-tighter">Pad Configuration</span>
                 </div>
              </div>

              <div className="space-y-10">
                 <div className="space-y-6">
                    <div className="flex justify-between items-center px-4">
                       <span className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">Pad Velocity</span>
                       <Badge variant="outline" className="text-primary border-primary/30">127 MAX</Badge>
                    </div>
                    <Slider defaultValue={[100]} max={127} className="px-2" />
                 </div>

                 <div className="space-y-6">
                    <div className="flex justify-between items-center px-4">
                       <span className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">Humanization</span>
                       <span className="text-lg font-mono font-bold text-accent">12%</span>
                    </div>
                    <Slider defaultValue={[12]} max={50} className="px-2" />
                 </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                 <div className="p-8 bg-black/40 border border-white/5 rounded-3xl flex flex-col gap-4">
                    <Volume2 className="w-6 h-6 text-muted-foreground" />
                    <span className="text-lg font-bold">Gain HD</span>
                 </div>
                 <div className="p-8 bg-black/40 border border-white/5 rounded-3xl flex flex-col gap-4">
                    <Settings2 className="w-6 h-6 text-muted-foreground" />
                    <span className="text-lg font-bold">Routing</span>
                 </div>
              </div>
           </Card>

           <Card className="glass-panel p-10 bg-accent/5 border-accent/20 rounded-[3.5rem] flex flex-col gap-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                 <History className="w-12 h-12 text-accent opacity-20" />
              </div>
              <div className="flex items-center gap-5">
                 <Target className="w-8 h-8 text-accent animate-pulse" />
                 <span className="text-2xl font-black uppercase tracking-tighter">Global Smart Sync</span>
              </div>
              <p className="text-muted-foreground font-medium">
                When active, all triggered performance DNA is strictly aligned to the project root key ({targetKey}) and tempo ({bpm} BPM).
              </p>
              <Button className="h-16 rounded-2xl bg-accent text-accent-foreground font-black text-lg uppercase shadow-glow-accent hover:scale-[1.02] transition-all">
                Enable Atomic Alignment
              </Button>
           </Card>
        </div>
      </div>
    </div>
  );
}
