
"use client";

import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Radio, ArrowRightLeft, Volume2, Waves } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkstation } from "../morpho-shell";

const tracks = [
  { id: 1, name: "KICK DRUM", type: "drum", color: "primary" },
  { id: 2, name: "SNARE_01", type: "drum", color: "primary" },
  { id: 3, name: "PERC LOOP", type: "perc", color: "accent" },
  { id: 4, name: "SUB BASS", type: "bass", color: "foreground" },
  { id: 5, name: "SYNTH PAD", type: "synth", color: "primary" },
  { id: 6, name: "LEAD VOCAL", type: "vocal", color: "accent" },
  { id: 7, name: "BACKING VOX", type: "vocal", color: "accent" },
  { id: 8, name: "MASTER", type: "master", color: "foreground" },
];

export function MixerView() {
  const { isPlaying } = useWorkstation();
  const [volumes, setVolumes] = useState<Record<number, number>>(
    tracks.reduce((acc, t) => ({ ...acc, [t.id]: t.type === 'master' ? 100 : 80 }), {})
  );

  const [meterLevels, setMeterLevels] = useState<Record<number, number>>(
    tracks.reduce((acc, t) => ({ ...acc, [t.id]: 0 }), {})
  );

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setMeterLevels(prev => {
          const next = { ...prev };
          tracks.forEach(t => {
            const base = volumes[t.id];
            next[t.id] = base * 0.6 + Math.random() * (base * 0.4);
          });
          return next;
        });
      }, 80);
    } else {
      setMeterLevels(tracks.reduce((acc, t) => ({ ...acc, [t.id]: 0 }), {}));
    }
    return () => clearInterval(interval);
  }, [isPlaying, volumes]);

  return (
    <div className="flex flex-col gap-6 h-full animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Studio Mixer HD</h2>
          <p className="text-muted-foreground">32-bit floating point precision routing and hardware logic</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 border-white/10 hover:bg-white/5">
            <Radio className="w-4 h-4 text-primary" /> 
            <span className="text-xs font-bold uppercase">VST Rack</span>
          </Button>
          <Button variant="outline" className="gap-2 border-white/10 hover:bg-white/5">
            <ArrowRightLeft className="w-4 h-4 text-accent" /> 
            <span className="text-xs font-bold uppercase">Routing Matrix</span>
          </Button>
        </div>
      </div>

      <Card className="glass-panel p-1 bg-card/40 flex overflow-x-auto min-h-[550px] shadow-2xl border-white/5 custom-scrollbar">
        {tracks.map((track) => (
          <div 
            key={track.id} 
            className={cn(
              "w-32 flex flex-col border-r border-white/5 transition-all duration-300",
              track.type === 'master' ? "bg-white/5 border-l border-white/10 w-44 shadow-[inset_0_0_50px_rgba(255,255,255,0.02)]" : "hover:bg-white/5"
            )}
          >
            {/* Professional Metering Section */}
            <div className="flex-1 flex gap-1.5 p-3 px-8 pb-4">
              {/* Left Channel */}
              <div className="flex-1 bg-black/40 rounded-sm overflow-hidden flex flex-col justify-end p-0.5 border border-white/5">
                <div 
                  className={cn(
                    "w-full transition-all duration-100 rounded-sm",
                    track.color === 'primary' ? 'bg-primary shadow-[0_0_15px_rgba(140,102,255,0.5)]' : 'bg-accent shadow-[0_0_15px_rgba(102,153,255,0.5)]'
                  )} 
                  style={{ height: `${meterLevels[track.id]}%` }} 
                />
              </div>
              {/* Right Channel */}
              <div className="flex-1 bg-black/40 rounded-sm overflow-hidden flex flex-col justify-end p-0.5 border border-white/5 opacity-80">
                <div 
                   className={cn(
                    "w-full transition-all duration-150 rounded-sm",
                    track.color === 'primary' ? 'bg-primary' : 'bg-accent'
                  )} 
                  style={{ height: `${meterLevels[track.id] * (0.9 + Math.random() * 0.1)}%` }} 
                />
              </div>
            </div>

            {/* Fader Section */}
            <div className="h-72 flex flex-col items-center justify-center p-4 py-8 bg-black/20 relative">
              <div className="absolute inset-y-8 left-1/2 -translate-x-1/2 w-0.5 bg-white/5" />
              <Slider 
                orientation="vertical" 
                defaultValue={[volumes[track.id]]} 
                max={100} 
                step={0.5}
                className="h-full z-10"
                onValueChange={(val) => setVolumes({...volumes, [track.id]: val[0]})}
              />
              <div className="mt-4 text-[10px] font-mono font-bold text-muted-foreground uppercase">
                {volumes[track.id] > 0 ? `-${(100 - volumes[track.id]).toFixed(1)} dB` : '-inf'}
              </div>
            </div>

            {/* Console Controls */}
            <div className="p-4 border-t border-white/5 space-y-3 bg-secondary/10">
              <div className="grid grid-cols-2 gap-2">
                <Button variant="secondary" size="sm" className="h-7 text-[10px] font-bold border border-white/5 hover:bg-destructive/20 hover:text-destructive transition-colors">MUTE</Button>
                <Button variant="secondary" size="sm" className="h-7 text-[10px] font-bold border border-white/5 hover:bg-primary/20 hover:text-primary transition-colors">SOLO</Button>
              </div>
              <div className="h-12 bg-black/60 rounded flex flex-col items-center justify-center border border-white/10 overflow-hidden shadow-inner">
                <span className={cn(
                  "text-[10px] font-mono leading-none uppercase truncate px-2 w-full text-center font-bold tracking-tighter",
                  track.color === 'primary' ? 'text-primary' : 'text-accent'
                )}>
                  {track.name}
                </span>
                <span className="text-[8px] text-muted-foreground font-mono mt-1 opacity-60">
                  CH: {track.id < 10 ? `0${track.id}` : track.id}
                </span>
              </div>
            </div>
          </div>
        ))}
        {/* Fill empty space */}
        <div className="flex-1 border-r border-white/5 bg-white/[0.01]" />
      </Card>
    </div>
  );
}
