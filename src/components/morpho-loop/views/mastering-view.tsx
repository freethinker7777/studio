"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { 
  Zap, 
  Waves, 
  Activity, 
  BarChart3, 
  Maximize2, 
  Target,
  Settings2,
  Volume2,
  Lock,
  AudioWaveform
} from "lucide-react";

export function MasteringView() {
  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Mastering Window</h2>
          <p className="text-muted-foreground">Finalize your sound with professional LUFS monitoring and spectral polishing.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 border-primary/20 text-primary hover:bg-primary/10">
            <Maximize2 className="w-4 h-4" />
            LUFS Metering
          </Button>
          <Button className="bg-primary text-primary-foreground font-bold">
            Export Master Track
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Spectral Analyzer (Large) */}
        <Card className="lg:col-span-3 glass-panel border-primary/10 bg-card/40 overflow-hidden">
          <CardHeader className="border-b border-white/5">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Waves className="w-5 h-5 text-primary" />
                Spectral Analyzer HD
              </CardTitle>
              <div className="flex gap-4 text-[10px] font-mono text-muted-foreground">
                <span>PEAK: -0.2 dB</span>
                <span>RMS: -14.2 dB</span>
                <span className="text-primary font-bold">LUFS: -9.0</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 h-[300px] relative">
            <div className="absolute inset-0 flex items-end gap-1 px-4 py-8">
              {Array.from({ length: 48 }).map((_, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-primary/20 rounded-t-sm transition-all duration-300 border-t border-primary/40"
                  style={{ height: `${Math.random() * 80 + 20}%` }}
                />
              ))}
            </div>
            {/* Grid Overlay */}
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 pointer-events-none opacity-10">
              <div className="border-r border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-b border-white" />
            </div>
            <div className="absolute bottom-2 left-4 right-4 flex justify-between text-[8px] font-mono text-muted-foreground uppercase tracking-widest">
              <span>20Hz</span>
              <span>200Hz</span>
              <span>2kHz</span>
              <span>10kHz</span>
              <span>20kHz</span>
            </div>
          </CardContent>
        </Card>

        {/* Master Output Meter */}
        <Card className="lg:col-span-1 glass-panel border-accent/20 bg-card/60 p-6 flex flex-col gap-6">
          <div className="flex-1 flex gap-2">
            {[0, 1].map(m => (
              <div key={m} className="flex-1 bg-secondary rounded-lg overflow-hidden flex flex-col justify-end p-1">
                <div 
                  className="w-full bg-gradient-to-t from-primary via-accent to-destructive rounded-sm transition-all duration-75"
                  style={{ height: `${Math.random() * 40 + 50}%` }}
                />
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <div className="flex justify-between text-[10px] font-bold uppercase text-muted-foreground tracking-tighter">
              <span>Dynamic Range</span>
              <span className="text-accent">9.2 dB</span>
            </div>
            <Progress value={75} className="h-1 bg-white/5" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Mastering Chain Slots */}
        {[
          { name: "Saturator", active: true, color: "primary", icon: Settings2 },
          { name: "Glue Comp", active: true, color: "accent", icon: Target },
          { name: "EQ Eight", active: false, color: "muted", icon: AudioWaveform },
          { name: "Soft Clipper", active: true, color: "destructive", icon: Lock },
        ].map((plugin, i) => (
          <Card key={i} className={cn("glass-panel border-white/5 transition-all", plugin.active ? "opacity-100" : "opacity-50")}>
            <CardHeader className="p-4 pb-2">
              <div className="flex items-center justify-between mb-2">
                <div className={cn("p-1.5 rounded bg-white/5", plugin.active && `text-${plugin.color}`)}>
                  <plugin.icon className="w-4 h-4" />
                </div>
                <div className={cn("w-2 h-2 rounded-full", plugin.active ? `bg-${plugin.color} shadow-[0_0_5px_currentColor]` : "bg-white/10")} />
              </div>
              <CardTitle className="text-sm uppercase font-bold tracking-wider">{plugin.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-4">
               <div className="flex gap-2">
                 <div className="flex-1 space-y-1">
                    <span className="text-[9px] text-muted-foreground uppercase font-bold">Drive</span>
                    <Slider defaultValue={[45]} max={100} />
                 </div>
                 <div className="flex-1 space-y-1">
                    <span className="text-[9px] text-muted-foreground uppercase font-bold">Wet</span>
                    <Slider defaultValue={[100]} max={100} />
                 </div>
               </div>
               <Button variant="ghost" className="w-full h-7 text-[10px] font-bold uppercase bg-white/5">Configure</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
