"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Activity, Radio, Mic2, Music, Waves, ArrowRightLeft } from "lucide-react";
import { cn } from "@/lib/utils";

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
  const [volumes, setVolumes] = useState<Record<number, number>>(
    tracks.reduce((acc, t) => ({ ...acc, [t.id]: t.type === 'master' ? 100 : 80 }), {})
  );

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Studio Mixer HD</h2>
          <p className="text-muted-foreground">32-bit floating point precision routing</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Radio className="w-4 h-4" /> VST Rack
          </Button>
          <Button variant="outline" className="gap-2">
            <ArrowRightLeft className="w-4 h-4" /> Routing Matrix
          </Button>
        </div>
      </div>

      <Card className="glass-panel p-1 bg-card/40 flex overflow-x-auto min-h-[500px]">
        {tracks.map((track) => (
          <div 
            key={track.id} 
            className={cn(
              "w-28 flex flex-col border-r border-white/5 transition-colors",
              track.type === 'master' ? "bg-white/5 border-l border-white/10 w-36" : "hover:bg-white/5"
            )}
          >
            {/* Meter */}
            <div className="flex-1 flex gap-1 p-3 px-6 pb-2">
              <div className="flex-1 bg-secondary rounded-full overflow-hidden flex flex-col justify-end">
                <div 
                  className={cn(
                    "w-full transition-all duration-75 shadow-[0_0_15px_rgba(140,102,255,0.4)]",
                    track.color === 'primary' ? 'bg-primary' : 'bg-accent'
                  )} 
                  style={{ height: `${volumes[track.id] * 0.7 + (Math.random() * 20)}%` }} 
                />
              </div>
              <div className="flex-1 bg-secondary rounded-full overflow-hidden flex flex-col justify-end opacity-50">
                <div 
                   className={cn(
                    "w-full transition-all duration-75",
                    track.color === 'primary' ? 'bg-primary' : 'bg-accent'
                  )} 
                  style={{ height: `${volumes[track.id] * 0.6 + (Math.random() * 15)}%` }} 
                />
              </div>
            </div>

            {/* Fader Area */}
            <div className="h-64 flex items-center justify-center p-4">
              <Slider 
                orientation="vertical" 
                defaultValue={[volumes[track.id]]} 
                max={100} 
                step={1}
                className="h-full"
                onValueChange={(val) => setVolumes({...volumes, [track.id]: val[0]})}
              />
            </div>

            {/* Controls */}
            <div className="p-3 border-t border-white/5 space-y-2">
              <div className="grid grid-cols-2 gap-1">
                <Button variant="secondary" size="sm" className="h-6 text-[10px] font-bold">M</Button>
                <Button variant="secondary" size="sm" className="h-6 text-[10px] font-bold">S</Button>
              </div>
              <div className="h-10 bg-black/40 rounded flex flex-col items-center justify-center border border-white/5 overflow-hidden">
                <span className="text-[10px] font-mono text-primary leading-none uppercase truncate px-1 w-full text-center">
                  {track.name}
                </span>
                <span className="text-[8px] text-muted-foreground font-mono">
                  {volumes[track.id] > 0 ? `-${(100 - volumes[track.id]) / 10} dB` : '-inf'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
