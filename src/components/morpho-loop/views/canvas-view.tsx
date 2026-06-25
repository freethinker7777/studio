
"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Layers, MousePointer2, Scissors, Type, ZoomIn, Music, Sparkles, Activity } from "lucide-react";
import { useWorkstation } from "../morpho-shell";
import { cn } from "@/lib/utils";

export function CanvasView() {
  const { sessionStems, bpm, targetKey } = useWorkstation();
  const tracks = sessionStems.length > 0 
    ? sessionStems.map(s => s.name.toUpperCase()) 
    : ["DRUMS", "PERC", "BASS", "SYNTHS", "VOCALS", "FX"];

  return (
    <div className="flex flex-col gap-8 h-full animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-headline font-black uppercase italic tracking-tighter">Production<span className="text-accent neon-text-accent">Canvas</span></h2>
          <p className="text-muted-foreground text-lg font-medium">Arrange and structure your neural stems in high-definition.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-6 py-3 bg-accent/10 border border-accent/20 rounded-full shadow-glow-accent">
            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-[10px] font-black text-accent uppercase tracking-widest">Master Arrangement Active</span>
          </div>
          <div className="flex items-center gap-2 bg-secondary/50 p-2 rounded-2xl border border-white/10 shadow-inner">
            <Button variant="ghost" size="icon" className="h-10 w-10"><MousePointer2 className="w-5 h-5" /></Button>
            <Button variant="ghost" size="icon" className="h-10 w-10 text-primary bg-primary/10"><Scissors className="w-5 h-5" /></Button>
            <Button variant="ghost" size="icon" className="h-10 w-10"><Type className="w-5 h-5" /></Button>
            <div className="w-px h-6 bg-white/10 mx-2" />
            <Button variant="ghost" size="icon" className="h-10 w-10"><ZoomIn className="w-5 h-5" /></Button>
          </div>
        </div>
      </div>

      <Card className="glass-panel flex-1 bg-black/40 overflow-hidden flex flex-col relative rounded-[3rem] border-white/10 shadow-3xl min-h-[500px]">
        {/* Timeline Header */}
        <div className="h-14 border-b border-white/10 flex bg-white/5 backdrop-blur-xl">
          <div className="w-40 border-r border-white/10 flex items-center justify-center bg-black/20">
            <Layers className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 flex overflow-hidden">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="min-w-[160px] border-r border-white/5 px-4 flex items-center justify-start text-[11px] font-mono text-muted-foreground/60 font-bold">
                {String(i + 1).padStart(2, '0')}.1.00
              </div>
            ))}
          </div>
        </div>

        {/* Tracks Area */}
        <div className="flex-1 overflow-auto custom-scrollbar">
          {tracks.map((track, i) => {
            const stem = sessionStems[i];
            return (
              <div key={track} className="h-24 flex border-b border-white/5 group relative transition-colors hover:bg-white/[0.02]">
                <div className="w-40 border-r border-white/10 bg-black/40 px-6 flex items-center justify-between group-hover:bg-primary/5 sticky left-0 z-10 backdrop-blur-md">
                  <div className="flex flex-col">
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest",
                      stem ? (stem.color === 'primary' ? 'text-primary' : 'text-accent') : 'text-muted-foreground'
                    )}>{track}</span>
                    <span className="text-[8px] font-mono text-zinc-600 uppercase">CH_{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  {stem && <Activity className="w-3 h-3 text-primary/40" />}
                </div>
                <div className="flex-1 flex relative">
                  {/* Visual Grid Lines */}
                  {Array.from({ length: 16 }).map((_, j) => (
                    <div key={j} className="min-w-[160px] h-full border-r border-white/[0.03] pointer-events-none" />
                  ))}

                  {/* Dynamic Clips if stem exists */}
                  {stem && (
                    <div className={cn(
                      "absolute left-0 w-full h-16 top-4 rounded-2xl border flex items-center px-6 overflow-hidden shadow-2xl transition-all hover:scale-[1.01] cursor-grab active:cursor-grabbing group-hover:shadow-glow-primary",
                      stem.color === 'primary' 
                        ? "bg-primary/10 border-primary/30 text-primary" 
                        : "bg-accent/10 border-accent/30 text-accent"
                    )}>
                      <Music className="w-4 h-4 mr-3" />
                      <div className="flex flex-col">
                        <span className="text-[11px] font-black uppercase tracking-tighter italic">{stem.name} [ACTIVE]</span>
                        <span className="text-[9px] font-mono opacity-60 uppercase">{bpm} BPM / {targetKey}</span>
                      </div>
                      
                      {/* Waveform Background Simulation */}
                      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-end gap-1 px-4 py-2">
                        {Array.from({ length: 100 }).map((_, k) => (
                           <div key={k} className="flex-1 bg-current" style={{ height: `${Math.random() * 80 + 20}%` }} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State Overlay if no stems */}
        {sessionStems.length === 0 && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
             <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 animate-pulse border border-white/10">
                <Music className="w-10 h-10 text-muted-foreground opacity-30" />
             </div>
             <p className="text-2xl font-black uppercase tracking-widest text-muted-foreground opacity-40 italic">Timeline Standby</p>
             <p className="text-sm text-muted-foreground opacity-30 mt-2">Split a sound to populate the production canvas.</p>
          </div>
        )}

        {/* Current Time Indicator / Playhead */}
        <div className="absolute left-40 top-0 bottom-0 w-0.5 bg-primary/80 shadow-[0_0_20px_#8C66FF] z-30 pointer-events-none" />
      </Card>
    </div>
  );
}
