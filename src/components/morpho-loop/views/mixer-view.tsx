
"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Radio, ArrowRightLeft, Volume2, Waves, Sparkles, Zap, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkstation } from "../morpho-shell";

export function MixerView() {
  const { isPlaying, effortlessMode, setEffortlessMode, sessionStems } = useWorkstation();

  const tracks = useMemo(() => {
    const baseStems = sessionStems.length > 0 
      ? sessionStems.map((s, idx) => ({ id: idx + 1, name: s.name.toUpperCase(), type: s.type, color: s.color }))
      : [
          { id: 1, name: "KICK", type: "drum", color: "primary" as const },
          { id: 2, name: "SNARE", type: "drum", color: "primary" as const },
          { id: 3, name: "PERC", type: "perc", color: "accent" as const },
          { id: 4, name: "BASS", type: "bass", color: "foreground" as const },
          { id: 5, name: "SYNTH", type: "synth", color: "primary" as const },
          { id: 6, name: "VOCAL", type: "vocal", color: "accent" as const },
        ];
    
    return [...baseStems, { id: 99, name: "MASTER", type: "master", color: "foreground" as const }];
  }, [sessionStems]);

  const [volumes, setVolumes] = useState<Record<number, number>>({});
  const [meterLevels, setMeterLevels] = useState<Record<number, number>>({});

  useEffect(() => {
    // Initialize volumes if not already set
    const initialVolumes: Record<number, number> = {};
    tracks.forEach(t => {
      initialVolumes[t.id] = t.type === 'master' ? 100 : 80;
    });
    setVolumes(prev => ({ ...initialVolumes, ...prev }));
  }, [tracks]);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setMeterLevels(prev => {
          const next = { ...prev };
          tracks.forEach(t => {
            const base = effortlessMode ? 75 + Math.random() * 10 : (volumes[t.id] || 80);
            next[t.id] = base * 0.6 + Math.random() * (base * 0.4);
          });
          return next;
        });
      }, 80);
    } else {
      const offLevels: Record<number, number> = {};
      tracks.forEach(t => offLevels[t.id] = 0);
      setMeterLevels(offLevels);
    }
    return () => clearInterval(interval);
  }, [isPlaying, volumes, effortlessMode, tracks]);

  return (
    <div className="flex flex-col gap-6 md:gap-10 h-full animate-in slide-in-from-bottom-8 duration-500 pb-32">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 py-6 md:py-10 border-b border-white/10">
        <div className="space-y-4 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-4">
             <div className="w-3.5 h-3.5 rounded-full bg-primary neon-pulse" />
             <span className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.6em] text-primary">Studio Console 32-Bit</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Mixer<span className="text-accent neon-text-accent">Studio</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-2xl font-medium tracking-tight mx-auto lg:mx-0">
            {sessionStems.length > 0 
              ? `${sessionStems.length} Neural Stems routed. Effortless Mode is active.` 
              : "No active stems. Load a song in Sound Lab to route audio DNA."}
          </p>
        </div>
        
        <div className="flex items-center justify-between lg:justify-center gap-6 md:gap-8 bg-black/60 p-4 md:p-8 rounded-full md:rounded-[3.5rem] border border-white/15 shadow-2xl backdrop-blur-3xl">
           <div className="flex flex-col text-right">
              <span className="text-[9px] md:text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em] md:tracking-[0.3em] mb-1 leading-none">AI Magic Clean</span>
              <span className={cn("text-sm md:text-2xl font-black uppercase italic tracking-tight leading-none", effortlessMode ? "text-accent neon-text-accent" : "text-muted-foreground")}>
                {effortlessMode ? "ACTIVE" : "OFF"}
              </span>
           </div>
           <Switch 
              checked={effortlessMode} 
              onCheckedChange={setEffortlessMode}
              className="scale-125 md:scale-150 data-[state=checked]:bg-accent"
           />
        </div>
      </div>

      <Card className="glass-panel p-2 bg-card/40 flex overflow-x-auto min-h-[500px] md:min-h-[650px] shadow-3xl border-white/5 custom-scrollbar rounded-[2rem] md:rounded-[4rem]">
        {tracks.map((track) => (
          <div 
            key={track.id} 
            className={cn(
              "min-w-[120px] md:w-40 flex flex-col border-r border-white/5 transition-all duration-300",
              track.type === 'master' ? "bg-white/5 border-l border-white/10 min-w-[160px] md:w-56" : "hover:bg-white/5"
            )}
          >
            {/* Optimized Metering for Touch */}
            <div className="flex-1 flex gap-1.5 md:gap-2 p-4 md:p-6 px-8 md:px-12 pb-6 md:pb-8">
              <div className="flex-1 bg-black/40 rounded-sm overflow-hidden flex flex-col justify-end p-0.5 border border-white/5">
                <div 
                  className={cn(
                    "w-full transition-all duration-100 rounded-sm",
                    track.color === 'primary' ? 'bg-primary' : (track.color === 'accent' ? 'bg-accent' : 'bg-foreground')
                  )} 
                  style={{ height: `${meterLevels[track.id] || 0}%` }} 
                />
              </div>
              <div className="flex-1 bg-black/40 rounded-sm overflow-hidden flex flex-col justify-end p-0.5 border border-white/5 opacity-50">
                <div 
                   className={cn(
                    "w-full transition-all duration-150 rounded-sm",
                    track.color === 'primary' ? 'bg-primary' : (track.color === 'accent' ? 'bg-accent' : 'bg-foreground')
                  )} 
                  style={{ height: `${(meterLevels[track.id] || 0) * 0.8}%` }} 
                />
              </div>
            </div>

            {/* Touch-Friendly Fader */}
            <div className="h-64 md:h-80 flex flex-col items-center justify-center p-4 py-8 md:py-12 bg-black/20 relative">
              <div className="absolute inset-y-8 md:inset-y-12 left-1/2 -translate-x-1/2 w-px bg-white/10" />
              <Slider 
                orientation="vertical" 
                value={[volumes[track.id] || (track.type === 'master' ? 100 : 80)]} 
                max={100} 
                step={0.5}
                disabled={effortlessMode && track.type !== 'master'}
                className="h-full z-10"
                onValueChange={(val) => setVolumes({...volumes, [track.id]: val[0]})}
              />
              <div className="mt-4 md:mt-6 text-[9px] md:text-[11px] font-mono font-black text-muted-foreground uppercase leading-none">
                {(volumes[track.id] || (track.type === 'master' ? 100 : 80)).toFixed(1)}
              </div>
            </div>

            {/* Mobile Controls */}
            <div className="p-4 md:p-6 border-t border-white/5 space-y-3 md:space-y-4 bg-secondary/10">
              <div className="grid grid-cols-2 gap-2">
                <Button variant="secondary" size="sm" className="h-8 md:h-10 text-[9px] md:text-[11px] font-black uppercase rounded-lg">M</Button>
                <Button variant="secondary" size="sm" className="h-8 md:h-10 text-[9px] md:text-[11px] font-black uppercase rounded-lg">S</Button>
              </div>
              <div className="h-12 md:h-16 bg-black/60 rounded-xl md:rounded-[1.5rem] flex flex-col items-center justify-center border border-white/10 shadow-inner overflow-hidden">
                <span className={cn(
                  "text-[10px] md:text-[12px] font-black leading-none uppercase truncate px-2 w-full text-center tracking-tighter italic",
                  track.color === 'primary' ? 'text-primary' : (track.color === 'accent' ? 'text-accent' : 'text-foreground')
                )}>
                  {track.name}
                </span>
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
