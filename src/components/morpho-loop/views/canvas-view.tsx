"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Layers, MousePointer2, Scissors, Type, ZoomIn, Music, Sparkles } from "lucide-react";

export function CanvasView() {
  const tracks = ["DRUMS", "PERC", "BASS", "SYNTHS", "VOCALS", "FX"];

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Production Canvas</h2>
          <p className="text-muted-foreground">Construct entire tracks using Gig Bag harmonic intelligence</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full">
            <Sparkles className="w-3 h-3 text-accent" />
            <span className="text-[10px] font-bold text-accent uppercase tracking-wider">Harmonic Alignment Active</span>
          </div>
          <div className="flex items-center gap-2 bg-secondary/50 p-1 rounded-lg border border-white/5">
            <Button variant="ghost" size="icon" className="h-8 w-8"><MousePointer2 className="w-4 h-4" /></Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-primary bg-primary/10"><Scissors className="w-4 h-4" /></Button>
            <Button variant="ghost" size="icon" className="h-8 w-8"><Type className="w-4 h-4" /></Button>
            <div className="w-px h-4 bg-white/10 mx-1" />
            <Button variant="ghost" size="icon" className="h-8 w-8"><ZoomIn className="w-4 h-4" /></Button>
          </div>
        </div>
      </div>

      <Card className="glass-panel flex-1 bg-card/40 overflow-hidden flex flex-col relative">
        {/* Timeline Header */}
        <div className="h-10 border-b border-white/10 flex bg-white/5">
          <div className="w-32 border-r border-white/10 flex items-center justify-center">
            <Layers className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex-1 flex overflow-hidden">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="min-w-[120px] border-r border-white/5 px-2 flex items-center justify-start text-[10px] font-mono text-muted-foreground">
                {i + 1}.1.0
              </div>
            ))}
          </div>
        </div>

        {/* Tracks Area */}
        <div className="flex-1 overflow-auto">
          {tracks.map((track, i) => (
            <div key={track} className="h-16 flex border-b border-white/5 group relative">
              <div className="w-32 border-r border-white/10 bg-white/5 px-4 flex items-center justify-between group-hover:bg-primary/5">
                <span className="text-[10px] font-bold uppercase tracking-widest">{track}</span>
              </div>
              <div className="flex-1 flex relative">
                {/* Simulated Clips */}
                {i === 0 && (
                  <div className="absolute left-[120px] w-[480px] h-10 top-3 rounded-lg bg-primary/20 border border-primary/40 flex items-center px-4 overflow-hidden shadow-[0_0_20px_rgba(140,102,255,0.15)]">
                    <Music className="w-3 h-3 text-primary mr-2" />
                    <span className="text-[10px] font-bold text-primary uppercase">Main_8_Beat</span>
                    <div className="absolute inset-0 opacity-20 pointer-events-none" 
                      style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 19px, #8C66FF 20px)' }} />
                  </div>
                )}
                {i === 3 && (
                  <div className="absolute left-[240px] w-[240px] h-10 top-3 rounded-lg bg-accent/20 border border-accent/40 flex items-center px-4 overflow-hidden">
                    <Sparkles className="w-3 h-3 text-accent mr-2" />
                    <span className="text-[10px] font-bold text-accent uppercase">Pad_Evolution [Aligned]</span>
                  </div>
                )}
                {/* Vertical Grid Lines */}
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="min-w-[120px] h-full border-r border-white/5 pointer-events-none" />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Current Time Indicator */}
        <div className="absolute left-[280px] top-0 bottom-0 w-0.5 bg-primary/60 shadow-[0_0_10px_#8C66FF] z-20" />
      </Card>
    </div>
  );
}
