"use client";

import React, { useState, useEffect, useRef } from "react";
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

  // Simulated step sequencer movement
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStep(prev => (prev + 1) % 16);
      }, 150); // Rough approximation of 1/16th notes
    } else {
      setCurrentStep(0);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePadPress = (index: number) => {
    setActivePad(index);
    
    // Capture freestyle recording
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
        title: "No Data",
        description: "Capture some freestyle hits first while in RECORD mode.",
      });
      return;
    }
    
    // In a real app, this would shift notes to the nearest 'tick' or 'step'
    toast({
      title: "Atomic Quantize Complete",
      description: `Aligned ${recordedPerformance.length} notes to ${quantizeRes} grid.`,
    });
    // For demo purposes, we "process" them
  };

  const clearPerformance = () => {
    setRecordedPerformance([]);
    toast({
      description: "Recording buffer cleared.",
    });
  };

  return (
    <div className="flex flex-col gap-6 h-full animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold flex items-center gap-3">
            MPC-4000 Intelligence
            <Badge className="bg-primary/20 text-primary border-primary/20 text-[10px]">64-Voice Poly</Badge>
          </h2>
          <p className="text-muted-foreground">Professional rhythmic programming with Atomic Timing Engine (960 PPQN)</p>
        </div>
        <div className="flex items-center gap-3">
          {isRecording && (
            <div className="flex items-center gap-2 px-3 py-1 bg-destructive/10 border border-destructive/20 rounded-full animate-pulse">
              <Mic className="w-3 h-3 text-destructive" />
              <span className="text-[10px] font-bold text-destructive uppercase">Capture Active</span>
            </div>
          )}
          <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-lg border border-white/5">
            <Cpu className="w-3 h-3 text-accent" />
            <Label className="text-[10px] font-bold uppercase text-muted-foreground">3xOSC Engine</Label>
            <Switch defaultChecked className="scale-75" />
          </div>
          <Button 
            variant="outline" 
            onClick={applyQuantization}
            className="gap-2 border-accent/20 text-accent hover:bg-accent/10 h-10 px-4"
          >
            <Target className="w-4 h-4" />
            <span className="text-xs font-bold uppercase">Atomic Quantize</span>
          </Button>
          <Button className="bg-primary text-primary-foreground gap-2 font-bold h-10 px-4">
            <Music4 className="w-4 h-4" />
            <span className="text-xs font-bold uppercase">Pattern Sync</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        {/* MPC Pads Section */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <Card className="glass-panel p-6 bg-card/40 border-white/5 shadow-2xl relative">
            <div className="grid grid-cols-4 gap-3 aspect-square">
              {[...drumPads].reverse().map((name, i) => (
                <button
                  key={i}
                  onMouseDown={() => handlePadPress(i)}
                  className={cn(
                    "relative flex flex-col items-center justify-end p-2 rounded-lg border-2 border-white/5 bg-secondary/30 transition-all duration-75 select-none overflow-hidden",
                    activePad === i ? "pad-active" : "hover:border-primary/40 active:scale-95 shadow-inner"
                  )}
                >
                  <span className="absolute top-1 left-2 text-[9px] font-mono text-muted-foreground opacity-50">{16 - i}</span>
                  <span className="text-[9px] font-bold uppercase tracking-tighter truncate w-full text-center">{name}</span>
                  {activePad === i && <div className="absolute inset-0 bg-primary/20 animate-ping pointer-events-none" />}
                </button>
              ))}
            </div>
            {isRecording && (
              <div className="absolute inset-0 border-2 border-destructive/20 rounded-lg pointer-events-none animate-pulse" />
            )}
          </Card>

          <Card className="glass-panel p-4 flex flex-col gap-3 bg-secondary/10">
            <h3 className="text-[10px] font-bold uppercase text-muted-foreground flex items-center justify-between tracking-widest">
              <span className="flex items-center gap-2"><Layers className="w-3 h-3" /> Performance Log</span>
              <span className="text-accent">{recordedPerformance.length} EVENTS</span>
            </h3>
            <div className="flex gap-2">
               <Button 
                variant="secondary" 
                className="flex-1 h-8 text-[9px] font-bold uppercase"
                disabled={recordedPerformance.length === 0}
                onClick={applyQuantization}
               >
                 <Sparkles className="w-3 h-3 mr-2" /> Commit
               </Button>
               <Button 
                variant="ghost" 
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={clearPerformance}
               >
                 <Trash2 className="w-4 h-4" />
               </Button>
            </div>
          </Card>
        </div>

        {/* High-Resolution Grid Section */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <Card className="glass-panel flex-1 bg-card/40 overflow-hidden flex flex-col border-white/5 shadow-xl">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <span className="text-sm font-bold tracking-tight">SEQUENCE_PRO_01</span>
                  <span className="text-[9px] text-accent font-mono uppercase font-bold">Resolution: 1/1000 Beat Precision</span>
                </div>
                <div className="flex gap-1.5 ml-4">
                  {[0, 1, 2, 3].map(b => (
                    <div key={b} className={cn(
                      "w-2 h-2 rounded-full transition-all duration-300", 
                      Math.floor(currentStep / 4) === b ? "bg-primary shadow-[0_0_10px_rgba(140,102,255,1)] scale-125" : "bg-white/10"
                    )} />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Select value={quantizeRes} onValueChange={setQuantizeRes}>
                  <SelectTrigger className="w-[130px] h-8 text-[10px] font-bold bg-white/5 border-white/10 uppercase">
                    <SelectValue placeholder="Resolution" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1/16">1/16 Standard</SelectItem>
                    <SelectItem value="1/32">1/32 Precision</SelectItem>
                    <SelectItem value="atomic">1/1000 ATOMIC</SelectItem>
                  </SelectContent>
                </Select>
                <div className="h-8 px-3 flex items-center bg-white/5 rounded border border-white/10 text-[10px] font-bold text-muted-foreground">
                  SWING: 16.4%
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4 custom-scrollbar">
              <div className="flex flex-col gap-1.5">
                {drumPads.slice(0, 8).map((pad, idx) => (
                  <div key={idx} className="flex items-center gap-3 group">
                    <div className="w-20 text-right pr-2">
                      <span className="text-[9px] font-bold text-muted-foreground uppercase truncate block group-hover:text-primary transition-colors tracking-tighter">{pad}</span>
                    </div>
                    <div className="flex-1 grid grid-cols-16 gap-1">
                      {Array.from({ length: 16 }).map((_, step) => {
                        const isMainBeat = step % 4 === 0;
                        const isActive = step === currentStep && isPlaying;
                        
                        // Check if this step has a recorded hit in the freestyle buffer
                        const hasFreestyleHit = recordedPerformance.some(p => p.padId === (15 - idx) && p.time === step);
                        const isTriggered = ((idx === 0 && step % 4 === 0) || (idx === 2 && step % 8 === 4)) || hasFreestyleHit;

                        return (
                          <div 
                            key={step} 
                            className={cn(
                              "h-10 rounded-sm cursor-pointer transition-all border border-white/5 relative group/step",
                              isMainBeat ? "bg-white/10" : "bg-white/5",
                              isTriggered ? (hasFreestyleHit ? "bg-accent/40 border-accent/60 shadow-[0_0_10px_rgba(102,153,255,0.4)]" : "bg-primary/20 border-primary/40 shadow-[inset_0_0_10px_rgba(140,102,255,0.2)]") : "hover:bg-white/10",
                              isActive ? "border-primary shadow-[0_0_15px_rgba(140,102,255,0.4)] z-10 scale-105 bg-primary/10" : ""
                            )}
                          >
                            {isTriggered && <div className={cn("absolute inset-x-1 top-2 h-1 rounded-full opacity-60", hasFreestyleHit ? "bg-accent" : "bg-primary")} />}
                            {isActive && <div className="absolute inset-0 bg-primary/20 animate-pulse" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className="glass-panel p-4 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-all group border-accent/20">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Timer className="text-accent w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-widest text-accent">Atomic Micro-Timing</h4>
                <p className="text-[10px] text-muted-foreground">Quantize freestyle to 0.001 beat for professional feel</p>
              </div>
            </Card>
            <Card className="glass-panel p-4 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-all group border-primary/20">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Activity className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-widest text-primary">Live Session Capture</h4>
                <p className="text-[10px] text-muted-foreground">Recording active hits to the performance log</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
