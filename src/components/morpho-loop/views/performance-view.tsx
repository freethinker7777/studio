
"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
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
  Settings2,
  Waves
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkstation } from "../morpho-shell";
import { harmonizeAndRekeyTrack } from "@/ai/flows/harmonize-and-rekey-track";

const mockPads = Array.from({ length: 16 }).map((_, i) => ({
  id: i + 1,
  name: `PAD ${(i + 1).toString().padStart(2, '0')}`,
  color: i % 4 === 0 ? "primary" : (i % 2 === 0 ? "accent" : "muted-foreground"),
  sample: null
}));

export function PerformanceView() {
  const { isRecording, setIsRecording, bpm, targetKey } = useWorkstation();
  const [activePad, setActivePad] = useState<number | null>(null);
  const [isSyncing, setIsSyncing] = useState<number | null>(null);
  const [atomicAlignment, setAtomicAlignment] = useState(true);
  const { toast } = useToast();

  const handlePadTrigger = (id: number) => {
    setActivePad(id);
    setTimeout(() => setActivePad(null), 120);
  };

  const handleSmartSync = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSyncing(id);
    try {
      await harmonizeAndRekeyTrack({
        audioDataUri: "data:audio/wav;base64,...",
        targetKey: targetKey,
        harmonizationStyle: "Align strictly to project tempo."
      });
      toast({ title: "Sync Success", description: `Pad ${id} aligned to ${targetKey}.` });
    } catch (err) {
      toast({ variant: "destructive", title: "Sync Fault", description: "Could not align." });
    } finally {
      setIsSyncing(null);
    }
  };

  return (
    <div className="flex flex-col gap-6 md:gap-10 h-full max-w-7xl mx-auto px-2 md:px-4 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Responsive Performance Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8 py-6 md:py-10 border-b border-white/10">
        <div className="space-y-4 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-4">
             <div className={cn("w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full", isRecording ? "bg-destructive animate-pulse" : "bg-accent neon-pulse-accent")} />
             <span className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.3em] md:tracking-[0.6em] text-accent/90">
               {isRecording ? "Capturing Freestyle" : "Freestyle Engine Online"}
             </span>
          </div>
          <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Freestyle<span className="text-primary neon-text-primary">Hub</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-2xl font-medium tracking-tight max-w-3xl mx-auto lg:mx-0">
            Play sounds freely—they always snap to your beat.
          </p>
        </div>
        
        <div className="flex justify-center">
           <Button 
              size="lg" 
              onClick={() => setIsRecording(!isRecording)}
              className={cn(
                "h-20 md:h-24 px-8 md:px-12 rounded-full md:rounded-[2.5rem] font-black text-lg transition-all gap-4 border-2 shadow-2xl w-full sm:w-auto",
                isRecording 
                  ? "bg-destructive text-white border-destructive/50" 
                  : "bg-background border-white/15 text-foreground hover:bg-white/5"
              )}
           >
              <Mic2 className={cn("w-6 h-6 md:w-7 md:h-7", isRecording && "animate-bounce")} />
              {isRecording ? "STOP" : "RECORD PERFORMANCE"}
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 flex-1 pb-32">
        {/* Responsive Pad Grid */}
        <div className="lg:col-span-7 flex flex-col gap-8 order-2 lg:order-1">
           <Card className="glass-panel p-4 md:p-12 bg-black/60 rounded-[2.5rem] md:rounded-[4rem] border-white/10 shadow-3xl relative overflow-hidden">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8 aspect-square sm:aspect-auto md:aspect-square relative z-10">
                 {mockPads.map((pad) => (
                   <button
                     key={pad.id}
                     onMouseDown={() => handlePadTrigger(pad.id)}
                     className={cn(
                       "group relative h-28 sm:h-auto rounded-2xl md:rounded-[2.5rem] border transition-all duration-75 flex flex-col items-center justify-center sm:justify-end p-4 md:p-6 select-none active:scale-95 touch-none",
                       activePad === pad.id 
                        ? "bg-primary text-primary-foreground border-primary shadow-glow-primary" 
                        : "bg-white/[0.03] border-white/5 hover:border-white/20",
                     )}
                   >
                     <div className="absolute top-2 left-3 md:top-4 md:left-6 flex items-center gap-2">
                        <span className="text-[8px] md:text-[10px] font-mono font-bold opacity-30">{pad.id.toString().padStart(2, '0')}</span>
                        {isSyncing === pad.id && <RefreshCcw className="w-3 h-3 md:w-3.5 md:h-3.5 animate-spin text-accent" />}
                     </div>
                     
                     <span className="font-black text-[10px] md:text-[13px] uppercase tracking-tighter mb-2 md:mb-4">{pad.name}</span>
                     
                     <div 
                        onClick={(e) => handleSmartSync(pad.id, e)}
                        className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all shadow-lg"
                     >
                        <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
                     </div>
                   </button>
                 ))}
              </div>
           </Card>
        </div>

        {/* Sidebar Controls - Optimized for Mobile */}
        <div className="lg:col-span-5 flex flex-col gap-6 md:gap-10 order-1 lg:order-2">
           <Card className="glass-panel p-6 md:p-10 bg-white/[0.02] border-white/10 rounded-[2.5rem] md:rounded-[3.5rem] space-y-6 md:space-y-10 shadow-2xl">
              <div className="flex items-center gap-4 md:gap-6">
                 <div className="p-3 md:p-4 rounded-2xl md:rounded-3xl bg-primary/10 text-primary">
                    <Settings2 className="w-6 h-6 md:w-10 md:h-10" />
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-muted-foreground leading-none mb-1">Pad Settings</span>
                    <span className="text-xl md:text-3xl font-black italic uppercase tracking-tighter">Controller HUD</span>
                 </div>
              </div>

              <div className="space-y-6 md:space-y-10">
                 <div className="space-y-4 md:space-y-6">
                    <div className="flex justify-between items-center px-2 md:px-4">
                       <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Pad Sensitivity</span>
                       <Badge variant="outline" className="text-primary border-primary/30 uppercase font-black text-[10px]">Max</Badge>
                    </div>
                    <Slider defaultValue={[100]} max={127} className="px-2" />
                 </div>

                 <div className="flex items-center justify-between px-2 md:px-4 bg-white/5 p-4 rounded-2xl">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground leading-none mb-1">Atomic Align</span>
                      <span className={cn("text-sm md:text-lg font-mono font-black", atomicAlignment ? "text-accent" : "text-muted-foreground")}>
                        {atomicAlignment ? "ACTIVE" : "OFF"}
                      </span>
                    </div>
                    <Switch checked={atomicAlignment} onCheckedChange={setAtomicAlignment} className="scale-125 data-[state=checked]:bg-accent" />
                 </div>
              </div>
           </Card>

           <Card className="hidden sm:flex glass-panel p-10 bg-primary/5 border-primary/20 rounded-[3.5rem] flex-col gap-6 shadow-2xl">
              <div className="flex items-center gap-5">
                 <Target className="w-8 h-8 text-primary animate-pulse" />
                 <span className="text-2xl font-black uppercase tracking-tighter italic">Smart Sync Active</span>
              </div>
              <p className="text-muted-foreground font-medium text-lg">
                Locked to **{targetKey}** and **{bpm} BPM**. 
              </p>
           </Card>
        </div>
      </div>
    </div>
  );
}
