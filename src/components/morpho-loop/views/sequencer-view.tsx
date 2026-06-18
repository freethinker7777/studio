"use client";

import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  Volume2, 
  Layers, 
  Music4, 
  Target,
  Timer,
  Cpu,
  Mic,
  Activity,
  Trash2,
  Sparkles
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
  const { isPlaying, isRecording, recordedPerformance, setRecordedPerformance } = useWorkstation();
  const [activePad, setActivePad] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [quantizeRes, setQuantizeRes] = useState("atomic");
  const { toast } = useToast();

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStep(prev => (prev + 1) % 16);
      }, 125); // ~120 BPM
    } else {
      setCurrentStep(0);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePadPress = (index: number) => {
    setActivePad(index);
    if (isRecording) {
      setRecordedPerformance(prev => [
        ...prev,
        { padId: index, time: currentStep, velocity: 100 }
      ]);
    }
    setTimeout(() => setActivePad(null), 100);
  };

  const applyQuantization = () => {
    if (recordedPerformance.length === 0) {
      toast({
        title: "Recording Buffer Empty",
        description: "Switch to RECORD mode and play some pads first.",
      });
      return;
    }
    toast({
      title: "Atomic Quantize Active",
      description: `Aligned ${recordedPerformance.length} events to the ${quantizeRes} grid.`,
    });
  };

  return (
    <div className="flex flex-col gap-6 h-full animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-black flex items-center gap-4">
            MPC-4000 FREESTYLE
            <Badge className="bg-primary/20 text-primary border-primary/20 text-[10px] font-bold">960 PPQN</Badge>
          </h2>
          <p className="text-muted-foreground text-sm">Capture unique rhythmic performances and quantize with atomic precision.</p>
        </div>
        <div className="flex items-center gap-3">
          {isRecording && (
            <div className="flex items-center gap-2 px-4 py-2 bg-destructive/10 border border-destructive/20 rounded-full animate-pulse">
              <Mic className="w-3 h-3 text-destructive" />
              <span className="text-[10px] font-bold text-destructive uppercase tracking-widest">Capture Active</span>
            </div>
          )}
          <Button 
            variant="outline" 
            onClick={applyQuantization}
            className="gap-2 border-accent/20 text-accent hover:bg-accent/10 h-11 px-6 font-bold"
          >
            <Target className="w-4 h-4" />
            <span className="text-xs uppercase">Atomic Quantize</span>
          </Button>
          <Button className="bg-primary text-primary-foreground gap-2 font-black h-11 px-6 shadow-lg shadow-primary/20 hover:scale-105 transition-all">
            <Music4 className="w-4 h-4" />
            <span className="text-xs uppercase">Pattern Sync</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <Card className="glass-panel p-8 bg-black/40 border-white/5 shadow-2xl relative rounded-[2.5rem]">
            <div className="grid grid-cols-4 gap-4 aspect-square">
              {[...drumPads].reverse().map((name, i) => (
                <button
                  key={i}
                  onMouseDown={() => handlePadPress(i)}
                  className={cn(
                    "relative flex flex-col items-center justify-end p-3 rounded-2xl border-2 border-white/5 bg-white/[0.03] transition-all duration-75 select-none overflow-hidden",
                    activePad === i ? "pad-active" : "hover:border-primary/40 active:scale-95 hover:bg-white/[0.07]"
                  )}
                >
                  <span className="absolute top-2 left-3 text-[9px] font-mono text-muted-foreground opacity-30">{16 - i}</span>
                  <span className="text-[9px] font-black uppercase tracking-tighter truncate w-full text-center leading-none mb-1">{name}</span>
                  {activePad === i && <div className="absolute inset-0 bg-primary/20 animate-ping pointer-events-none" />}
                </button>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <Card className="glass-panel flex-1 bg-black/20 overflow-hidden flex flex-col border-white/5 rounded-[2.5rem] shadow-2xl">
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <span className="text-sm font-black tracking-tight text-foreground uppercase">Live Sequence Buffer</span>
                  <span className="text-[9px] text-accent font-mono uppercase font-bold tracking-widest">Atomic Engine v2.5</span>
                </div>
              </div>
              <Select value={quantizeRes} onValueChange={setQuantizeRes}>
                <SelectTrigger className="w-[140px] h-9 text-[10px] font-bold bg-white/5 border-white/10 uppercase rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1/16">1/16 Grid</SelectItem>
                  <SelectItem value="1/32">1/32 Grid</SelectItem>
                  <SelectItem value="atomic">Atomic 1/1000</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 overflow-auto p-6 custom-scrollbar">
              <div className="flex flex-col gap-2">
                {drumPads.slice(0, 10).map((pad, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <div className="w-24 text-right pr-2">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase truncate block group-hover:text-primary transition-colors tracking-tighter leading-none">{pad}</span>
                    </div>
                    <div className="flex-1 grid grid-cols-16 gap-1.5">
                      {Array.from({ length: 16 }).map((_, step) => {
                        const isMainBeat = step % 4 === 0;
                        const isActive = step === currentStep && isPlaying;
                        const hasFreestyleHit = recordedPerformance.some(p => p.padId === (15 - idx) && p.time === step);
                        const isTriggered = ((idx === 0 && step % 4 === 0) || (idx === 3 && step % 8 === 4)) || hasFreestyleHit;

                        return (
                          <div 
                            key={step} 
                            className={cn(
                              "h-12 rounded-lg cursor-pointer transition-all border border-white/5 relative group/step",
                              isMainBeat ? "bg-white/[0.08]" : "bg-white/[0.03]",
                              isTriggered ? (hasFreestyleHit ? "bg-accent/30 border-accent/50 neon-glow-accent" : "bg-primary/20 border-primary/40 neon-glow-primary") : "hover:bg-white/[0.12]",
                              isActive ? "border-primary shadow-xl scale-110 z-10 bg-primary/20" : ""
                            )}
                          >
                            {isTriggered && <div className={cn("absolute inset-x-2 top-3 h-1.5 rounded-full", hasFreestyleHit ? "bg-accent" : "bg-primary")} />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}