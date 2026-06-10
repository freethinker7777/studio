
"use client";

import React from "react";
import { StemSeparator } from "../tools/stem-separator";
import { LoopSlicer } from "../tools/loop-slicer";
import { SynthesisDesigner } from "../tools/synthesis-designer";
import { AdaptiveRegenerator } from "../tools/adaptive-regenerator";
import { 
  Sparkles,
  Zap,
  Target,
  Repeat,
  Brain,
  MousePointer2
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function AIToolsView() {
  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
             <Sparkles className="w-5 h-5 text-primary" />
             <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Neural Production Suite</span>
          </div>
          <h2 className="text-4xl font-headline font-bold tracking-tight">AI Lab</h2>
          <p className="text-muted-foreground max-w-md">Professional intelligence that adapts to your creative style in real-time.</p>
        </div>
        <div className="flex items-center gap-3 bg-card px-5 py-3 rounded-2xl border border-white/5 shadow-2xl">
          <Brain className="w-5 h-5 text-accent" />
          <div className="flex flex-col">
            <span className="text-[9px] font-bold text-muted-foreground uppercase leading-none mb-1">Learning Model</span>
            <span className="text-xs font-bold text-accent">Adaptive_Morpho_v3.2</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Contextual Generation</h3>
              <div className="h-px flex-1 mx-4 bg-white/5" />
            </div>
            <AdaptiveRegenerator />
          </section>

          <section className="space-y-4">
             <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Neural Isolation</h3>
              <div className="h-px flex-1 mx-4 bg-white/5" />
            </div>
            <StemSeparator />
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card className="glass-panel border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group rounded-3xl overflow-hidden">
                <CardHeader className="p-8">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Target className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-2xl font-headline">Smart Quantize</CardTitle>
                  <CardDescription className="text-sm leading-relaxed mt-2">
                    Extract professional grooves and micro-timing from any loop with one click.
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <Button className="w-full h-12 bg-accent text-accent-foreground font-bold rounded-xl">Analyze Groove</Button>
                </CardContent>
              </Card>

              <Card className="glass-panel border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group rounded-3xl overflow-hidden">
                <CardHeader className="p-8">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Repeat className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-2xl font-headline">Harmonic Scan</CardTitle>
                  <CardDescription className="text-sm leading-relaxed mt-2">
                    Convert any track into professional MIDI chords using Gig Bag intelligence.
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <Button className="w-full h-12 bg-primary text-primary-foreground font-bold rounded-xl">Detect Chords</Button>
                </CardContent>
              </Card>
          </div>
        </div>

        <div className="space-y-8">
          <section className="space-y-4">
             <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Rhythm Analysis</h3>
              <div className="h-px flex-1 mx-4 bg-white/5" />
            </div>
            <LoopSlicer />
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Neural Synthesis</h3>
              <div className="h-px flex-1 mx-4 bg-white/5" />
            </div>
            <SynthesisDesigner />
          </section>
        </div>
      </div>
    </div>
  );
}
