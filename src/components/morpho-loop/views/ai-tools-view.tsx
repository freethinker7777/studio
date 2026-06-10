
"use client";

import React from "react";
import { StemSeparator } from "../tools/stem-separator";
import { LoopSlicer } from "../tools/loop-slicer";
import { SynthesisDesigner } from "../tools/synthesis-designer";
import { AdaptiveRegenerator } from "../tools/adaptive-regenerator";
import { 
  Cpu, 
  Sparkles,
  Zap,
  Target,
  Repeat,
  Brain
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function AIToolsView() {
  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-4xl font-headline font-bold tracking-tight">Neural Lab</h2>
          <p className="text-muted-foreground text-lg">Next-gen AI isolation, rhythmic intelligence, and adaptive sound design.</p>
        </div>
        <div className="flex items-center gap-3 bg-primary/10 px-6 py-2.5 rounded-full border border-primary/20 shadow-xl">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-bold text-primary tracking-[0.2em] uppercase">Engine: Adaptive_Morpho_v3</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-10">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1.5 bg-primary rounded-full" />
              <h3 className="text-xl font-headline font-bold uppercase tracking-widest">Adaptive Intelligence</h3>
            </div>
            <AdaptiveRegenerator />
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1.5 bg-accent rounded-full" />
              <h3 className="text-xl font-headline font-bold uppercase tracking-widest">Source Separation</h3>
            </div>
            <StemSeparator />
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1.5 bg-foreground rounded-full" />
              <h3 className="text-xl font-headline font-bold uppercase tracking-widest">Performance Engine</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card className="glass-panel border-accent/20 bg-accent/5 transition-all hover:bg-accent/10">
                <CardHeader>
                  <div className="p-3 rounded-xl bg-accent/20 text-accent w-fit mb-4">
                    <Target className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">Smart Quantize</CardTitle>
                  <CardDescription className="text-sm">
                    AI-driven groove extraction and micro-timing alignment for perfect professional feel.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full h-11 bg-accent text-accent-foreground font-bold">Launch Groove Analysis</Button>
                </CardContent>
              </Card>

              <Card className="glass-panel border-primary/20 bg-primary/5 transition-all hover:bg-primary/10">
                <CardHeader>
                  <div className="p-3 rounded-xl bg-primary/20 text-primary w-fit mb-4">
                    <Repeat className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">Chord Detect</CardTitle>
                  <CardDescription className="text-sm">
                    Extract complex chord progressions and musical notation directly from any audio track.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full h-11 bg-primary text-primary-foreground font-bold">Scan Harmonics</Button>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>

        <div className="space-y-10">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1.5 bg-primary rounded-full" />
              <h3 className="text-xl font-headline font-bold uppercase tracking-widest">Analysis</h3>
            </div>
            <LoopSlicer />
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1.5 bg-accent rounded-full" />
              <h3 className="text-xl font-headline font-bold uppercase tracking-widest">Synthesis</h3>
            </div>
            <SynthesisDesigner />
          </section>
        </div>
      </div>
    </div>
  );
}
