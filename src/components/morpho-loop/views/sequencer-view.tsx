"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  Music4, 
  Target,
  Cpu,
  Mic,
  Activity,
  Trash2,
  Sparkles,
  Zap,
  Timer,
  LayoutGrid
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkstation } from "../morpho-shell";

const drumPads = [
  "Kick 1", "Snare 1", "Clap", "Hat Closed",
  "Kick 2", "Snare 2", "Rimshot", "Hat Open",
  "Tom Low", "Tom Mid", "Tom High", "Crash",
  "FX 1", "FX 2", "Vocal Hit", "Sub Bass"
];

export function SequencerView() {
  const { isPlaying, isRecording, setIsRecording, bpm, recordedPerformance, setRecordedPerformance } = useWorkstation();
  const [activePad, setActivePad] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [quantizeRes, setQuantizeRes] = useState("1/16");
  const [patterns, setPatterns] = useState<Record<number, boolean[]>>(
    drumPads.reduce((acc, _, i) => ({ ...acc, [i]: Array(16).fill(false) }), {})
  );
  
  const { toast } = useToast();

  // Pattern Step Driver
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      // Logic for 120BPM 1/16th notes: (60/120)/4 = 125ms
      const stepInterval = (60 / bpm) / 4 * 1000;
      interval = setInterval(() => {
        setCurrentStep(prev => (prev + 1) % 16);
      }, stepInterval);
    } else {
      setCurrentStep(0);
    }
    return () => clearInterval(interval);
  }, [isPlaying, bpm]);

  const toggleStep = (padIdx: number, stepIdx: number) => {
    setPatterns(prev => {
      const newPattern = [...prev[padIdx]];
      newPattern[stepIdx] = !newPattern[stepIdx];
      return { ...prev, [padIdx]: newPattern };
    });
  };

  const handlePadPress = useCallback((index: number) => {
    setActivePad(index);
    
    // Live Recording Logic
    if (isRecording && isPlaying) {
      setPatterns(prev => {
        const newPattern = [...prev[index]];
        newPattern[currentStep] = true;
        return { ...prev, [index]: newPattern };
      });
    }

    setTimeout(() => setActivePad(null), 100);
  }, [isRecording, isPlaying, currentStep]);

  const clearPattern = () => {
    setPatterns(drumPads.reduce((acc, _, i) => ({ ...acc, [i]: Array(16).fill(false) }), {}));
    toast({ title: "Pattern Purged", description: "The sequencing buffer has been cleared." });
  };

  return (
    <div className="flex flex-col gap-8 h-full animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-32">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 py-8 border-b border-white/10">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="w-3 h-3 rounded-full bg-primary neon-pulse" />
             <span className="text-[12px] font-black uppercase tracking-[0.5em] text-primary">Freestyle Production Engine</span>
          </div>
          <h2 className="text-7xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Freestyle<span className="text-accent neon-text-accent">Sequencer</span>
          </h2>
          <p className="text-muted-foreground text-2xl font-medium tracking-tight max-w-2xl leading-tight">
            Program beats in real-time. Use the grid to draw patterns or record live from the MPC pads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Select value={quantizeRes} onValueChange={setQuantizeRes}>
            <SelectTrigger className="w-[180px] h-16 bg-white/5 border-white/15 rounded-2xl text-xs font-black uppercase tracking-widest focus:ring-primary/40">
              <SelectValue placeholder="Resolution" />
            </SelectTrigger>
            <SelectContent className="bg-card/90 backdrop-blur-3xl border-white/10">
              <SelectItem value="1/8" className="font-mono">1/8 Note</SelectItem>
              <SelectItem value="1/16" className="font-mono">1/16 Note</SelectItem>
              <SelectItem value="1/32" className="font-mono">1/32 Note</SelectItem>
            </SelectContent>
          </Select>

          <Button 
            variant="ghost" 
            onClick={clearPattern}
            className="h-16 px-8 rounded-2xl bg-destructive/10 text-destructive font-black uppercase gap-4 hover:bg-destructive/20 border border-destructive/20"
          >
            <Trash2 className="w-6 h-6" />
            Clear
          </Button>
          
          <Button 
            onClick={() => setIsRecording(!isRecording)}
            className={cn(
              "h-16 px-10 rounded-2xl font-black uppercase gap-4 shadow-2xl transition-all",
              isRecording ? "bg-destructive text-white animate-pulse" : "bg-primary text-primary-foreground"
            )}
          >
            <Mic className={cn("w-6 h-6", isRecording && "animate-bounce")} />
            {isRecording ? "RECORDING" : "LIVE CAPTURE"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* MPC Pads for Real-Time Triggering */}
        <div className="xl:col-span-4 space-y-8">
          <Card className="glass-panel p-8 bg-black/40 border-white/10 rounded-[3rem] shadow-3xl">
            <div className="grid grid-cols-4 gap-4 aspect-square">
              {[...drumPads].reverse().map((name, i) => {
                const padIdx = 15 - i;
                return (
                  <button
                    key={i}
                    onMouseDown={() => handlePadPress(padIdx)}
                    className={cn(
                      "relative flex flex-col items-center justify-end p-2 rounded-2xl border transition-all duration-75 select-none active:scale-90",
                      activePad === padIdx 
                        ? "bg-primary text-primary-foreground border-primary shadow-glow-primary scale-105" 
                        : "bg-white/[0.03] border-white/5 hover:border-white/20 hover:bg-white/[0.06]"
                    )}
                  >
                    <span className="absolute top-2 left-3 text-[9px] font-mono text-muted-foreground opacity-30">{padIdx + 1}</span>
                    <span className="text-[8px] font-black uppercase tracking-tighter truncate w-full text-center leading-none mb-1 opacity-70">{name}</span>
                    {activePad === padIdx && <div className="absolute inset-0 bg-primary/20 animate-ping pointer-events-none rounded-2xl" />}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="glass-panel p-10 bg-accent/5 border border-accent/20 rounded-[3rem] flex items-center gap-8 shadow-2xl group transition-all hover:bg-accent/10">
            <Sparkles className="w-12 h-12 text-accent group-hover:scale-110 transition-transform" />
            <div className="flex flex-col">
              <span className="text-[11px] font-black text-accent uppercase tracking-[0.4em]">Atomic Sync</span>
              <p className="text-xl font-black text-foreground uppercase italic tracking-tighter">Snap to Grid Active</p>
            </div>
          </Card>
        </div>

        {/* Step Grid for Pattern Programming */}
        <div className="xl:col-span-8">
          <Card className="glass-panel bg-black/40 border-white/10 rounded-[3.5rem] shadow-3xl overflow-hidden flex flex-col min-h-[600px]">
            {/* Timeline Header */}
            <div className="h-16 border-b border-white/5 flex items-center px-8 bg-white/[0.02]">
              <div className="w-24 border-r border-white/5 pr-4 flex items-center justify-end">
                <Timer className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="flex-1 flex px-4">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className={cn(
                    "flex-1 text-center font-mono text-[10px] font-bold text-muted-foreground transition-colors",
                    currentStep === i && isPlaying && "text-primary neon-text-primary"
                  )}>
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-auto p-8 custom-scrollbar space-y-3">
              {drumPads.map((pad, idx) => (
                <div key={idx} className="flex items-center gap-6 group">
                  <div className="w-24 text-right pr-4">
                    <span className="text-[11px] font-black text-muted-foreground uppercase truncate block group-hover:text-primary transition-colors tracking-tighter">
                      {pad}
                    </span>
                  </div>
                  <div className="flex-1 flex gap-2">
                    {patterns[idx].map((active, stepIdx) => {
                      const isMainBeat = stepIdx % 4 === 0;
                      const isActiveStep = currentStep === stepIdx && isPlaying;
                      return (
                        <div 
                          key={stepIdx}
                          onClick={() => toggleStep(idx, stepIdx)}
                          className={cn(
                            "flex-1 h-14 rounded-xl cursor-pointer transition-all border relative",
                            isMainBeat ? "bg-white/[0.08] border-white/10" : "bg-white/[0.03] border-white/5",
                            active ? "bg-primary/30 border-primary/50 shadow-glow-primary" : "hover:bg-white/[0.12]",
                            isActiveStep && "border-primary scale-110 z-10 bg-primary/20"
                          )}
                        >
                          {active && (
                            <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(140,102,255,0.8)]" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Status Footer */}
            <div className="h-12 border-t border-white/5 bg-white/[0.01] px-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Activity className="w-4 h-4 text-accent" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Neural Timing Engine Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent neon-pulse-accent" />
                <span className="text-[10px] font-mono font-bold text-accent uppercase">{bpm} BPM</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
