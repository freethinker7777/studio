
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
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkstation } from "../morpho-shell";

export function MasteringView() {
  const { isPlaying } = useWorkstation();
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
    <div className="flex flex-col gap-8 h-full animate-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold">Mastering Console</h2>
          <p className="text-muted-foreground">Finalize your professional output with high-definition LUFS monitoring and spectral polishing.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 border-primary/20 text-primary hover:bg-primary/10 h-11">
            <Maximize2 className="w-4 h-4" />
            <span className="text-xs font-bold uppercase">HD Metering</span>
          </Button>
          <Button className="bg-primary text-primary-foreground font-bold h-11 px-6 shadow-[0_0_20px_rgba(140,102,255,0.4)]">
            EXPORT MASTER WAV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Spectral Analyzer (Large) */}
        <Card className="lg:col-span-3 glass-panel border-primary/10 bg-card/40 overflow-hidden shadow-2xl">
          <CardHeader className="border-b border-white/5 bg-white/5 py-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                <Waves className="w-4 h-4 text-primary" />
                Spectral Analyzer HD
              </CardTitle>
              <div className="flex gap-6 text-[10px] font-mono font-bold">
                <div className="flex flex-col items-end">
                  <span className="text-muted-foreground uppercase opacity-50">Peak</span>
                  <span className="text-foreground">-0.2 dB</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-muted-foreground uppercase opacity-50">RMS</span>
                  <span className="text-foreground">-14.2 dB</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-muted-foreground uppercase opacity-50">Integrated</span>
                  <span className="text-primary">{lufs.toFixed(1)} LUFS</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 h-[320px] relative bg-black/20">
            <div className="absolute inset-0 flex items-end gap-1 px-4 py-12">
              {spectralData.map((val, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-gradient-to-t from-primary/10 via-primary/40 to-primary rounded-t-sm transition-all duration-150 border-t border-primary/40"
                  style={{ height: `${val}%` }}
                />
              ))}
            </div>
            {/* Grid Overlay */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none opacity-[0.03]">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border-r border-b border-white" />
              ))}
            </div>
            <div className="absolute bottom-3 left-4 right-4 flex justify-between text-[8px] font-mono text-muted-foreground uppercase font-bold tracking-[0.2em] opacity-50">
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
        <Card className="lg:col-span-1 glass-panel border-accent/20 bg-card/60 p-6 flex flex-col gap-6 shadow-2xl">
          <div className="flex-1 flex gap-3">
            {[0, 1].map(m => (
              <div key={m} className="flex-1 bg-black/40 rounded-lg overflow-hidden flex flex-col justify-end p-1 border border-white/5">
                <div 
                  className="w-full bg-gradient-to-t from-primary via-accent to-destructive rounded-sm transition-all duration-100 shadow-[0_0_20px_rgba(102,153,255,0.3)]"
                  style={{ height: `${isPlaying ? (lufs + 18) * 6 + Math.random() * 10 : 5}%` }}
                />
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <div className="flex justify-between text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
              <span>Dynamic Range</span>
              <span className="text-accent font-mono">{(14 - Math.abs(lufs - (-14))).toFixed(1)} PLR</span>
            </div>
            <Progress value={isPlaying ? 75 + Math.random() * 5 : 0} className="h-1.5 bg-white/5" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Mastering Chain Slots */}
        {[
          { name: "Vintage Saturator", active: true, color: "primary", icon: Settings2, value: 45 },
          { name: "Glue Compressor", active: true, color: "accent", icon: Target, value: 30 },
          { name: "Spectral EQ", active: true, color: "foreground", icon: AudioWaveform, value: 65 },
          { name: "True Peak Limiter", active: true, color: "destructive", icon: Lock, value: 95 },
        ].map((plugin, i) => (
          <Card key={i} className={cn("glass-panel border-white/5 transition-all hover:border-white/20 shadow-lg", !plugin.active && "opacity-50")}>
            <CardHeader className="p-4 pb-2">
              <div className="flex items-center justify-between mb-3">
                <div className={cn("p-2 rounded-lg bg-white/5", plugin.active && `text-${plugin.color}`)}>
                  <plugin.icon className="w-5 h-5" />
                </div>
                <div className={cn(
                  "w-3 h-3 rounded-full shadow-[0_0_10px_currentColor]",
                  plugin.active ? (plugin.color === 'primary' ? 'bg-primary text-primary' : (plugin.color === 'accent' ? 'bg-accent text-accent' : (plugin.color === 'destructive' ? 'bg-destructive text-destructive' : 'bg-foreground text-foreground'))) : "bg-white/10"
                )} />
              </div>
              <CardTitle className="text-xs uppercase font-bold tracking-widest">{plugin.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2 space-y-6">
               <div className="space-y-4">
                 <div className="space-y-2">
                    <div className="flex justify-between text-[9px] text-muted-foreground uppercase font-bold">
                      <span>Threshold / Drive</span>
                      <span className="text-foreground">{plugin.value}%</span>
                    </div>
                    <Slider defaultValue={[plugin.value]} max={100} className="cursor-pointer" />
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[9px] text-muted-foreground uppercase font-bold">
                      <span>Mix (Wet/Dry)</span>
                      <span className="text-foreground">100%</span>
                    </div>
                    <Slider defaultValue={[100]} max={100} className="cursor-pointer" />
                 </div>
               </div>
               <Button variant="ghost" className="w-full h-8 text-[10px] font-bold uppercase bg-white/5 hover:bg-white/10 border border-white/5">
                Detailed Config
               </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
