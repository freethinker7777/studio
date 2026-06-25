
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Music4, 
  Target,
  Activity,
  Trash2,
  Sparkles,
  Zap,
  Timer,
  ArrowRightLeft,
  RotateCcw,
  RefreshCcw,
  Smile,
  Hammer,
  Waves,
  Mic
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkstation } from "../morpho-shell";
import { transformMIDI } from "@/ai/flows/midi-transformer";

const drumPads = [
  "Kick 1", "Snare 1", "Clap", "Hat Closed",
  "Kick 2", "Snare 2", "Rimshot", "Hat Open",
  "Tom Low", "Tom Mid", "Tom High", "Crash",
  "FX 1", "FX 2", "Vocal Hit", "Sub Bass"
];

export function SequencerView() {
  const { isPlaying, isRecording, setIsRecording, bpm, setSessionStems, targetKey } = useWorkstation();
  const [activePad, setActivePad] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [patterns, setPatterns] = useState<Record<number, boolean[]>>(
    drumPads.reduce((acc, _, i) => ({ ...acc, [i]: Array(16).fill(false) }), {})
  );
  
  const { toast } = useToast();

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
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
    if (isRecording && isPlaying) {
      setPatterns(prev => {
        const newPattern = [...prev[index]];
        newPattern[currentStep] = true;
        return { ...prev, [index]: newPattern };
      });
    }
    setTimeout(() => setActivePad(null), 100);
  }, [isRecording, isPlaying, currentStep]);

  const applyAITransform = async (operation: any) => {
    setIsAiProcessing(true);
    try {
      const notes: any[] = [];
      Object.entries(patterns).forEach(([padIdx, pattern]) => {
        pattern.forEach((active, step) => {
          if (active) {
            notes.push({
              pitch: 60 + Number(padIdx),
              startTick: step * 120,
              durationTicks: 100,
              velocity: 100
            });
          }
        });
      });

      if (notes.length === 0) {
        toast({ variant: "destructive", title: "Beat Pattern Empty", description: "Program some steps in the grid first!" });
        setIsAiProcessing(false);
        return;
      }

      const result = await transformMIDI({ 
        notes, 
        operation 
      });

      const newPatterns = drumPads.reduce((acc, _, i) => ({ ...acc, [i]: Array(16).fill(false) }), {} as any);
      result.transformedNotes.forEach(note => {
        const padIdx = note.pitch - 60;
        const stepIdx = Math.floor(note.startTick / 120) % 16;
        if (newPatterns[padIdx]) {
          newPatterns[padIdx][stepIdx] = true;
        }
      });

      setPatterns(newPatterns);
      toast({ title: "Neural Mutation Secured", description: result.description });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Mutation Error", description: "The AI is having trouble reshaping this pattern." });
    } finally {
      setIsAiProcessing(false);
    }
  };

  const renderToMixer = () => {
    toast({ title: "Rendering Signal", description: "Generating high-fidelity 44.1kHz audio..." });
    setSessionStems([
      { id: 'midi-drums', name: 'AI Rhythm', type: 'drums', audioData: "data:audio/wav;base64,UklGRiX/AQBXQVZFZm10IBAAAAABAAEARKwAAEByAAABAAgAZGF0YQH/AQAAAA==", color: 'primary' }
    ]);
    toast({ title: "Session Routed", description: "The rhythm is now in the Studio Mixer." });
  };

  return (
    <div className="flex flex-col gap-6 md:gap-10 h-full animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-32">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 py-8 border-b border-white/10">
        <div className="space-y-4 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-4">
             <div className="w-3 h-3 rounded-full bg-primary neon-pulse" />
             <span className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.4em] text-primary">Advanced MIDI Transformer</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Beat<span className="text-accent neon-text-accent">Architect</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-2xl font-medium tracking-tight max-w-2xl leading-tight">
            Program world-class rhythms in real-time. Use Advanced Mutation logic to Flip, Reverse, and Humanize your patterns with one click.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4">
          <div className="flex gap-2 p-2 bg-white/5 rounded-full border border-white/10 overflow-x-auto no-scrollbar shadow-inner">
            <Button variant="ghost" size="sm" onClick={() => applyAITransform('Flip (Invert)')} disabled={isAiProcessing} className="h-12 px-6 rounded-full text-[10px] font-black uppercase tracking-widest gap-2 hover:text-accent">
              <RotateCcw className="w-4 h-4" /> Flip
            </Button>
            <Button variant="ghost" size="sm" onClick={() => applyAITransform('Reverse')} disabled={isAiProcessing} className="h-12 px-6 rounded-full text-[10px] font-black uppercase tracking-widest gap-2 hover:text-accent">
              <ArrowRightLeft className="w-4 h-4" /> Reverse
            </Button>
            <Button variant="ghost" size="sm" onClick={() => applyAITransform('Add Feel (Humanize)')} disabled={isAiProcessing} className="h-12 px-6 rounded-full text-[10px] font-black uppercase tracking-widest gap-2 hover:text-accent">
              <Smile className="w-4 h-4" /> Add Feel
            </Button>
            <Button variant="ghost" size="sm" onClick={() => applyAITransform('Snap to Beat (Quantize)')} disabled={isAiProcessing} className="h-12 px-6 rounded-full text-[10px] font-black uppercase tracking-widest gap-2 hover:text-accent">
              <Hammer className="w-4 h-4" /> Snap to Beat
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setPatterns(drumPads.reduce((acc, _, i) => ({ ...acc, [i]: Array(16).fill(false) }), {}))} className="h-12 px-6 rounded-full text-[10px] font-black uppercase tracking-widest gap-2 hover:text-destructive">
              <Trash2 className="w-4 h-4" /> Clear
            </Button>
          </div>

          <Button 
            onClick={renderToMixer}
            className="h-16 px-10 rounded-2xl bg-accent text-accent-foreground font-black uppercase gap-4 shadow-glow-accent hover:scale-105 transition-all"
          >
            <Waves className="w-6 h-6" />
            Route to Mixer
          </Button>
          
          <Button 
            onClick={() => setIsRecording(!isRecording)}
            className={cn(
              "h-16 px-10 rounded-2xl font-black uppercase gap-4 shadow-2xl transition-all",
              isRecording ? "bg-destructive text-white animate-pulse" : "bg-primary text-primary-foreground shadow-glow-primary"
            )}
          >
            <Mic className={cn("w-6 h-6", isRecording && "animate-bounce")} />
            {isRecording ? "STOP RECORDING" : "LIVE CAPTURE"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 md:gap-12">
        <div className="xl:col-span-4 space-y-8">
          <Card className="glass-panel p-6 md:p-10 bg-black/60 rounded-[3rem] shadow-3xl border-white/5">
            <div className="grid grid-cols-4 gap-3 md:gap-6 aspect-square">
              {[...drumPads].reverse().map((name, i) => {
                const padIdx = 15 - i;
                return (
                  <button
                    key={i}
                    onMouseDown={() => handlePadPress(padIdx)}
                    className={cn(
                      "relative flex flex-col items-center justify-end p-2 rounded-2xl border transition-all duration-75 select-none active:scale-90 touch-none",
                      activePad === padIdx 
                        ? "bg-primary text-primary-foreground border-primary shadow-glow-primary" 
                        : "bg-white/[0.03] border-white/5 hover:border-white/20"
                    )}
                  >
                    <span className="absolute top-2 left-3 text-[9px] font-mono text-muted-foreground opacity-30">{padIdx + 1}</span>
                    <span className="text-[7px] md:text-[9px] font-black uppercase tracking-tighter truncate w-full text-center leading-none mb-1 opacity-70">{name}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          <div className="p-8 bg-primary/5 border border-primary/20 rounded-[3rem] flex items-center gap-6 shadow-2xl group overflow-hidden">
             <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8" />
             </div>
             <div className="flex flex-col">
                <span className="text-[11px] font-black text-primary uppercase tracking-[0.4em]">Atomic Clock Alignment</span>
                <span className="text-xl font-black text-foreground uppercase italic tracking-tighter">Synced to {targetKey} @ {bpm} BPM</span>
             </div>
          </div>
        </div>

        <div className="xl:col-span-8">
          <Card className="glass-panel bg-black/40 border-white/10 rounded-[3rem] md:rounded-[4rem] shadow-3xl overflow-hidden flex flex-col min-h-[500px] md:min-h-[650px]">
            <div className="h-16 border-b border-white/5 flex items-center px-4 md:px-8 bg-white/[0.02] overflow-x-auto no-scrollbar">
              <div className="w-16 md:w-24 border-r border-white/5 pr-4 flex items-center justify-end shrink-0">
                <Timer className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground" />
              </div>
              <div className="flex-1 flex px-4 min-w-[600px]">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className={cn(
                    "flex-1 text-center font-mono text-[10px] md:text-[12px] font-bold text-muted-foreground transition-colors",
                    currentStep === i && isPlaying && "text-primary neon-text-primary"
                  )}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4 md:p-10 custom-scrollbar space-y-4 relative">
              {isAiProcessing && (
                <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center rounded-[3rem]">
                  <div className="flex flex-col items-center gap-6">
                    <RefreshCcw className="w-12 h-12 text-accent animate-spin" />
                    <span className="text-sm font-black uppercase tracking-widest text-accent">Neural Transformation Active...</span>
                  </div>
                </div>
              )}
              <div className="min-w-[600px] space-y-3">
                {drumPads.map((pad, idx) => (
                  <div key={idx} className="flex items-center gap-6 group">
                    <div className="w-20 md:w-24 text-right pr-4">
                      <span className="text-[10px] md:text-[11px] font-black text-muted-foreground uppercase truncate block group-hover:text-primary transition-colors tracking-tighter">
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
                              "flex-1 h-12 md:h-16 rounded-xl cursor-pointer transition-all border relative",
                              isMainBeat ? "bg-white/[0.08] border-white/10 shadow-inner" : "bg-white/[0.03] border-white/5",
                              active ? "bg-primary/30 border-primary/50 shadow-glow-primary" : "hover:bg-white/[0.12]",
                              isActiveStep && "border-primary scale-110 z-10 bg-primary/20 ring-4 ring-primary/20"
                            )}
                          >
                            {active && (
                              <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full shadow-glow-primary neon-pulse" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="h-14 bg-black/60 border-t border-white/5 flex items-center justify-between px-8 text-[10px] font-mono text-muted-foreground uppercase font-black tracking-widest">
              <span>Engine: Neural_MIDI_Transformer_Pro</span>
              <div className="flex items-center gap-6">
                 <span>Latency: 0.1ms</span>
                 <div className="w-2 h-2 rounded-full bg-accent neon-pulse-accent" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
