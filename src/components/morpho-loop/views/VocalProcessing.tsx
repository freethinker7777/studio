
"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Mic, Zap, Waves, Sparkles, Sliders, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function VocalProcessing() {
  const [autotune, setAutotune] = useState(75);
  const [reverb, setReverb] = useState(40);
  const [isLive, setIsLive] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-black/40 border border-white/5 p-8 rounded-[3rem] shadow-2xl">
        <div className="flex items-center gap-6">
          <div className={cn(
            "p-5 rounded-3xl transition-all duration-500",
            isLive ? "bg-cyan-500 text-black shadow-glow-accent scale-110" : "bg-white/5 text-zinc-500"
          )}>
            <Mic className={cn("w-10 h-10", isLive && "animate-pulse")} />
          </div>
          <div>
            <h3 className="text-3xl font-black uppercase italic tracking-tighter text-white">Neural Vocal Chain</h3>
            <div className="flex items-center gap-3 mt-1">
              <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 text-[10px] px-3 font-bold uppercase tracking-widest">Studio 32-Bit</Badge>
              <span className="text-[11px] font-mono text-zinc-500">Latency: 0.8ms</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 bg-zinc-950 p-6 rounded-3xl border border-white/10">
           <div className="flex flex-col text-right">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Live Monitor</span>
              <span className={cn("text-2xl font-black uppercase italic", isLive ? "text-cyan-400" : "text-zinc-700")}>
                {isLive ? "ON AIR" : "MUTED"}
              </span>
           </div>
           <Switch checked={isLive} onCheckedChange={setIsLive} className="scale-150 data-[state=checked]:bg-cyan-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="bg-black/60 border-white/5 rounded-[3rem] p-8 space-y-8 hover:border-cyan-500/30 transition-all group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Zap className="w-6 h-6 text-cyan-400" />
              <span className="text-sm font-black uppercase tracking-widest text-zinc-300">Neural Autotune</span>
            </div>
            <span className="text-2xl font-black font-mono text-cyan-400">{autotune}%</span>
          </div>
          <Slider value={[autotune]} onValueChange={(v) => setAutotune(v[0])} max={100} />
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-relaxed">
            Locked to project key. Instant pitch correction with zero artifacts.
          </p>
        </Card>

        <Card className="bg-black/60 border-white/5 rounded-[3rem] p-8 space-y-8 hover:border-pink-500/30 transition-all group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Waves className="w-6 h-6 text-pink-500" />
              <span className="text-sm font-black uppercase tracking-widest text-zinc-300">Studio Reverb</span>
            </div>
            <span className="text-2xl font-black font-mono text-pink-500">{reverb}%</span>
          </div>
          <Slider value={[reverb]} onValueChange={(v) => setReverb(v[0])} max={100} />
          <div className="flex flex-wrap gap-2">
            {["Room", "Hall", "Plate", "Space"].map(mode => (
              <Badge key={mode} variant="outline" className="cursor-pointer hover:bg-white/10 text-[9px] uppercase font-bold border-white/5">{mode}</Badge>
            ))}
          </div>
        </Card>

        <Card className="bg-black/60 border-white/5 rounded-[3rem] p-8 space-y-8 hover:border-emerald-500/30 transition-all group">
           <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Sparkles className="w-6 h-6 text-emerald-400" />
              <span className="text-sm font-black uppercase tracking-widest text-zinc-300">AI Mastering</span>
            </div>
            <Badge className="bg-emerald-400 text-black font-black text-[9px] uppercase tracking-tighter">Active</Badge>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between text-[10px] text-zinc-400 uppercase font-black tracking-widest">
              <span>Dynamic Range</span>
              <span className="text-emerald-400">Perfect</span>
            </div>
            <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
              <div className="h-full w-[85%] bg-emerald-400 animate-pulse" />
            </div>
          </div>
          <button className="w-full h-12 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase text-[10px] tracking-[0.2em] hover:bg-emerald-400 hover:text-black transition-all">
            Optimize Spectral Balance
          </button>
        </Card>
      </div>
    </div>
  );
}
