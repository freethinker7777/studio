
"use client";

import React from "react";
import { StemSeparator } from "../tools/stem-separator";
import { LoopSlicer } from "../tools/loop-slicer";
import { SynthesisDesigner } from "../tools/synthesis-designer";
import { 
  Cpu, 
  Target,
  Repeat,
  History,
  Trash2,
  MousePointer2,
  Sparkles,
  BookOpen
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function AIToolsView() {
  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Neural Intelligence Core</h2>
          <p className="text-muted-foreground">Expert reasoning based on legacy synthesis, 3xOSC, and hardware workstation architectures</p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 shadow-[0_0_15px_rgba(140,102,255,0.1)]">
          <Cpu className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-xs font-bold text-primary tracking-widest uppercase">Legacy Brain Sync: Pro 2.0</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Main AI Functional Blocks */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-l-4 border-primary pl-4">
              <h3 className="text-xl font-headline font-bold uppercase tracking-tight">Source Isolation & Stemming</h3>
            </div>
            <StemSeparator />
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-2 border-l-4 border-accent pl-4">
              <h3 className="text-xl font-headline font-bold uppercase tracking-tight">Live Performance & Timing</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card className="glass-panel border-accent/40 bg-accent/5 shadow-[0_0_30px_rgba(140,102,255,0.05)] hover:border-accent/60 transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-lg bg-accent/20 text-accent">
                      <Target className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">Atomic Precision</span>
                  </div>
                  <CardTitle className="text-lg">Super Quantize Brain</CardTitle>
                  <CardDescription>
                    Achieve professional hardware feel with precision down to the 1000th of a beat. Perfect for micro-timing adjustments.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-accent text-accent-foreground font-bold">Apply Atomic Quantize</Button>
                </CardContent>
              </Card>

              <Card className="glass-panel border-primary/20 hover:border-primary/40 transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-lg bg-primary/20 text-primary">
                      <Repeat className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">Rhythmic Ghostwriter</span>
                  </div>
                  <CardTitle className="text-lg">Perfect Beat Repeater</CardTitle>
                  <CardDescription>
                    Tap along and let the AI perfectly repeat your notes with that classic human-yet-precise "swing" timing.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-primary text-primary-foreground font-bold">Activate Auto-Repeat</Button>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {/* Sidebar AI Functional Blocks */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-l-4 border-primary pl-4">
              <h3 className="text-xl font-headline font-bold uppercase tracking-tight">Loop Analysis</h3>
            </div>
            <LoopSlicer />
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-2 border-l-4 border-accent pl-4">
              <h3 className="text-xl font-headline font-bold uppercase tracking-tight">Sound Design</h3>
            </div>
            <SynthesisDesigner />
          </section>

          <Card className="glass-panel border-primary/40 bg-primary/5">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Sparkles className="w-5 h-5 text-accent animate-pulse" />
                <BookOpen className="w-4 h-4 text-muted-foreground" />
              </div>
              <CardTitle className="text-lg uppercase font-bold tracking-tighter">Gig Bag Harmonic Brain</CardTitle>
              <CardDescription>Professional keyboard voicings and "Picture Chord" alignment active.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 mb-4">
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase block">Key Detected</span>
                  <span className="text-lg font-headline font-bold">C Minor</span>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase block">Alignment</span>
                  <span className="text-lg font-headline font-bold text-accent">HD</span>
                </div>
              </div>
              <Button variant="outline" className="w-full border-primary/20 text-primary font-bold">Reference Library</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
