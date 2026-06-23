
"use client";

import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { 
  Zap, 
  Waves, 
  Maximize2, 
  Target,
  Settings2,
  Lock,
  AudioWaveform,
  Activity,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkstation } from "../morpho-shell";

export function MasteringView() {
  const { isPlaying, sessionStems } = useWorkstation();
  const [spectralData, setSpectralData] = useState<number[]>(Array(48).fill(20));
  const [lufs, setLufs] = useState(-14.0);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setSpectralData(prev => prev.map(() => Math.random() * 80 + 20));
        setLufs(prev => {
          const target = -9.0;
          return prev + (target - prev) * 0.1 + (Math.random() - 0.5) * 0.5;
        });
      }, 100);
    } else {
      setSpectralData(Array(48).fill(5));
      setLufs(-18.0);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="flex flex-col gap-8 h-full animate-in zoom-in duration-500 pb-32">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-6 md:py-10 border-b border-white/10">
        <div>
           <div className="flex items-center gap-4 mb-2">
             <div className="w-2 h-2 rounded-full bg-primary neon-pulse" />
             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Neural Mastering Logic</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">Mastering<span className="text-primary neon-text-primary">Console</span></h2>
          <p className="text-muted-foreground text-lg md:text-2xl font-medium tracking-tight">
            {sessionStems.length > 0 
              ? `Mastering ${sessionStems.length} routed stems with studio-grade LUFS monitoring.` 
              : "Studio Idle. Route stems from Sound Lab to engage mastering engines."}
          </p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="gap-2 border-primary/20 text-primary hover:bg-primary/10 h-16 px-8 rounded-2xl">
            <Maximize2 className="w-6 h-6" />
            <span className="text-xs font-black uppercase tracking-widest">HD Metering</span>
          </Button>
          <Button className="bg-primary text-primary-foreground font-black h-16 px-10 rounded-2xl shadow-glow-primary hover:scale-105 transition-all">
            EXPORT MASTER WAV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Spectral Analyzer (Large) */}
        <Card className="lg:col-span-3 glass-panel border-white/10 bg-black/40 overflow-hidden shadow-2xl rounded-[3rem]">
          <CardHeader className="border-b border-white/5 bg-white/5 p-8">
            <div className="flex items-center justify-between">
              <CardTitle className="text-[14px] font-black uppercase tracking-[0.4em] flex items-center gap-4">
                <Waves className="w-6 h-6 text-primary" />
                Spectral Analyzer HD
              </CardTitle>
              <div className="flex gap-10 text-[11px] font-mono font-black uppercase">
                <div className="flex flex-col items-end">
                  <span className="text-muted-foreground opacity-50">Peak</span>
                  <span className="text-foreground tracking-tighter">-0.2 dB</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-muted-foreground opacity-50">RMS</span>
                  <span className="text-foreground tracking-tighter">-14.2 dB</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-muted-foreground opacity-50">Integrated</span>
                  <span className="text-primary neon-text-primary tracking-tighter">{lufs.toFixed(1)} LUFS</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 h-[400px] relative bg-black/40">
            <div className="absolute inset-0 flex items-end gap-1 px-8 py-20">
              {spectralData.map((val, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-gradient-to-t from-primary/10 via-primary/40 to-primary rounded-t-sm transition-all duration-150 border-t border-primary/40 shadow-glow-primary"
                  style={{ height: `${val}%` }}
                />
              ))}
            </div>
            {/* Grid Overlay */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none opacity-[0.05]">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border-r border-b border-white/20" />
              ))}
            </div>
            <div className="absolute bottom-6 left-8 right-8 flex justify-between text-[10px] font-mono text-muted-foreground uppercase font-black tracking-[0.4em] opacity-40">
              <span>20Hz</span>
              <span>100Hz</span>
              <span>500Hz</span>
              <span>2kHz</span>
              <span>10kHz</span>
              <span>20kHz</span>
            </div>
          </CardContent>
        </Card>

        {/* Master Output Meter */}
        <Card className="lg:col-span-1 glass-panel border-accent/20 bg-black/60 p-8 flex flex-col gap-10 shadow-2xl rounded-[3rem]">
          <div className="flex-1 flex gap-4">
            {[0, 1].map(m => (
              <div key={m} className="flex-1 bg-black/40 rounded-2xl overflow-hidden flex flex-col justify-end p-1 border border-white/5">
                <div 
                  className="w-full bg-gradient-to-t from-primary via-accent to-destructive rounded-xl transition-all duration-100 shadow-glow-primary"
                  style={{ height: `${isPlaying ? (lufs + 18) * 6 + Math.random() * 10 : 5}%` }}
                />
              </div>
            ))}
          </div>
          <div className="space-y-6">
            <div className="flex justify-between text-[11px] font-black uppercase text-muted-foreground tracking-[0.3em]">
              <span>Dynamic Range</span>
              <span className="text-accent font-mono">{(14 - Math.abs(lufs - (-14))).toFixed(1)} PLR</span>
            </div>
            <Progress value={isPlaying ? 75 + Math.random() * 5 : 0} className="h-3 bg-white/5 rounded-full" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
        {/* Mastering Chain Slots */}
        {[
          { name: "Vintage Saturator", active: true, color: "primary", icon: Settings2, value: 45 },
          { name: "Glue Compressor", active: true, color: "accent", icon: Target, value: 30 },
          { name: "Spectral EQ", active: true, color: "foreground", icon: AudioWaveform, value: 65 },
          { name: "True Peak Limiter", active: true, color: "destructive", icon: Lock, value: 95 },
        ].map((plugin, i) => (
          <Card key={i} className={cn("glass-panel border-white/5 bg-white/[0.02] transition-all hover:border-accent/40 shadow-xl rounded-[2.5rem]", !plugin.active && "opacity-50")}>
            <CardHeader className="p-8 pb-4">
              <div className="flex items-center justify-between mb-6">
                <div className={cn("p-4 rounded-2xl bg-black/40 border border-white/10", plugin.active && `text-${plugin.color}`)}>
                  <plugin.icon className="w-6 h-6" />
                </div>
                <div className={cn(
                  "w-4 h-4 rounded-full shadow-[0_0_15px_currentColor]",
                  plugin.active ? (plugin.color === 'primary' ? 'bg-primary text-primary' : (plugin.color === 'accent' ? 'bg-accent text-accent' : (plugin.color === 'destructive' ? 'bg-destructive text-destructive' : 'bg-foreground text-foreground'))) : "bg-white/10"
                )} />
              </div>
              <CardTitle className="text-[12px] uppercase font-black tracking-[0.4em]">{plugin.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-2 space-y-8">
               <div className="space-y-6">
                 <div className="space-y-3">
                    <div className="flex justify-between text-[10px] text-muted-foreground uppercase font-black tracking-widest">
                      <span>Drive</span>
                      <span className="text-foreground">{plugin.value}%</span>
                    </div>
                    <Slider defaultValue={[plugin.value]} max={100} className="cursor-pointer" />
                 </div>
                 <div className="space-y-3">
                    <div className="flex justify-between text-[10px] text-muted-foreground uppercase font-black tracking-widest">
                      <span>Wet Mix</span>
                      <span className="text-foreground">100%</span>
                    </div>
                    <Slider defaultValue={[100]} max={100} className="cursor-pointer" />
                 </div>
               </div>
               <Button variant="ghost" className="w-full h-12 text-[10px] font-black uppercase bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl tracking-widest">
                Config Engine
               </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
