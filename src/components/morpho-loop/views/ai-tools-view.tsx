
"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StemSeparator } from "../tools/stem-separator";
import { 
  AudioWaveform, 
  Settings2, 
  Cpu, 
  Combine, 
  Split,
  BookOpen,
  Sparkles,
  Scissors,
  Zap,
  Waves,
  Edit3,
  Repeat,
  MousePointer2,
  Trash2,
  History,
  Volume2,
  Target,
  Timer
} from "lucide-react";

export function AIToolsView() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const simulateProcessing = () => {
    setIsProcessing(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setIsProcessing(false);
      }
    }, 100);
  };

  return (
    <div className="flex flex-col gap-10">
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

      {/* NEW: Source Isolation Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-l-4 border-primary pl-4">
          <h3 className="text-xl font-headline font-bold uppercase tracking-tight">Source Isolation & Stemming</h3>
        </div>
        <StemSeparator />
      </section>

      {/* NEW: Performance & Hardware Brain Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-l-4 border-accent pl-4">
          <h3 className="text-xl font-headline font-bold uppercase tracking-tight">Live Performance Brain</h3>
          <span className="text-xs text-muted-foreground">(Legacy Hardware Intelligence)</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Super Quantize / Atomic Timing */}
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
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 bg-white/5 rounded border border-white/10">
                  <span className="text-[10px] font-mono text-accent uppercase">Current Resolution</span>
                  <span className="text-xs font-bold text-accent">0.001 Beats</span>
                </div>
                <Button className="w-full bg-accent text-accent-foreground font-bold" onClick={simulateProcessing} disabled={isProcessing}>
                   {isProcessing ? "Recalculating..." : "Apply Atomic Quantize"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Note Repeat / Ghostwriter */}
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
              <div className="flex gap-2 p-3 bg-white/5 rounded-lg border border-white/5 mb-3">
                {['1/8', '1/16', '1/32', 'Trip'].map(t => (
                  <div key={t} className="flex-1 text-center py-1 text-[10px] font-bold border border-white/10 rounded cursor-pointer hover:bg-primary/20">{t}</div>
                ))}
              </div>
              <Button className="w-full bg-primary text-primary-foreground font-bold">Activate Auto-Repeat</Button>
            </CardContent>
          </Card>

          {/* Undo/Navigation / Smart Memory */}
          <Card className="glass-panel border-foreground/20 hover:border-foreground/40 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-secondary text-foreground">
                  <History className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Deep Navigation</span>
              </div>
              <CardTitle className="text-lg">Smart Undo & Cleanup</CardTitle>
              <CardDescription>
                Made a mistake? The AI identifies unwanted hits and erases them instantly, keeping only your best moments.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <Button variant="secondary" className="w-full gap-2 text-xs font-bold uppercase">
                  <Trash2 className="w-3 h-3" /> Selective Erase
                </Button>
                <Button variant="secondary" className="w-full gap-2 text-xs font-bold uppercase">
                  <MousePointer2 className="w-3 h-3" /> Find Best Loop
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Existing Neural Engines Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-l-4 border-primary pl-4">
          <h3 className="text-xl font-headline font-bold uppercase tracking-tight">Synthesis & Analysis Engines</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* BeatSlicer / Granulizer */}
          <Card className="glass-panel hover:border-primary/30 transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-primary/20 text-primary">
                  <Scissors className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">BeatSlicer Engine</span>
              </div>
              <CardTitle className="font-headline text-xl">Intelligent Loop Slicer</CardTitle>
              <CardDescription>AI-powered transient detection with 'Cut itself' logic for complex rhythmic loops.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase text-muted-foreground">
                  <span>Cutoff Sensitivity</span>
                  <span className="text-primary">85%</span>
                </div>
                <Progress value={85} className="h-1" />
              </div>
              <Button className="w-full bg-primary text-primary-foreground font-bold" onClick={simulateProcessing} disabled={isProcessing}>
                {isProcessing ? `Analyzing... ${progress}%` : "Run BeatSlicer"}
              </Button>
            </CardContent>
          </Card>

          {/* Neural Synthesis Designer */}
          <Card className="glass-panel hover:border-accent/30 transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-accent/20 text-accent">
                  <Zap className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">3xOSC / Harmor / DX10</span>
              </div>
              <CardTitle className="font-headline text-xl">Neural Synthesis</CardTitle>
              <CardDescription>Generate patch architectures based on legacy subtractive and additive models.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select defaultValue="subtractive">
                <SelectTrigger className="bg-white/5 border-white/5 h-10">
                  <SelectValue placeholder="Select Engine" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="subtractive">3xOSC (Subtractive)</SelectItem>
                  <SelectItem value="fm">DX10 (FM)</SelectItem>
                  <SelectItem value="additive">Harmor (Additive)</SelectItem>
                  <SelectItem value="metallic">Autogun (Metallic)</SelectItem>
                </SelectContent>
              </Select>
              <Button className="w-full border-accent/20 text-accent hover:bg-accent/10 font-bold">
                Design Neural Patch
              </Button>
            </CardContent>
          </Card>

          {/* Edison-Style Editor */}
          <Card className="glass-panel hover:border-primary/30 transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-primary/20 text-primary">
                  <Edit3 className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Edison Core</span>
              </div>
              <CardTitle className="font-headline text-xl">Spectral Editor</CardTitle>
              <CardDescription>Advanced audio editing with noise reduction and loop point optimization.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 border-2 border-dashed border-white/10 rounded-xl bg-white/5 flex flex-col items-center justify-center gap-3">
                <AudioWaveform className="w-10 h-10 text-muted-foreground opacity-30" />
                <p className="text-sm text-muted-foreground text-center">Drop audio for Edison analysis</p>
              </div>
              <Button className="w-full bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 font-bold">
                Open Edison AI
              </Button>
            </CardContent>
          </Card>

          {/* Harmonic Intelligence */}
          <Card className="glass-panel border-primary/40 shadow-[0_0_30px_rgba(140,102,255,0.05)]">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-primary/20 text-primary">
                  <Settings2 className="w-6 h-6" />
                </div>
                <Sparkles className="w-4 h-4 text-accent animate-spin-slow" />
              </div>
              <CardTitle className="font-headline text-xl">Gig Bag Harmonic Brain</CardTitle>
              <CardDescription>Professional keyboard voicings and "Picture Chord" harmonic alignment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase block">Key Detected</span>
                  <span className="text-lg font-headline font-bold">C Minor</span>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase block">Alignment</span>
                  <span className="text-lg font-headline font-bold text-accent">Active</span>
                </div>
              </div>
              <Button className="w-full bg-primary text-primary-foreground font-bold flex gap-2">
                <BookOpen className="w-4 h-4" /> Reference Library
              </Button>
            </CardContent>
          </Card>

          {/* Neural Pattern Mutator */}
          <Card className="glass-panel hover:border-accent/30 transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-accent/20 text-accent">
                  <Combine className="w-6 h-6" />
                </div>
              </div>
              <CardTitle className="font-headline text-xl">Neural Mutator</CardTitle>
              <CardDescription>Evolutionary rhythmic structures with 'Cut itself' logic for clean polyphony.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium px-1">
                  <span>Mutation Intensity</span>
                  <span className="text-accent">65%</span>
                </div>
                <Progress value={65} className="h-1.5" />
              </div>
              <Button className="w-full border-accent/20 text-accent hover:bg-accent/10 font-bold">
                Generate Evolutions
              </Button>
            </CardContent>
          </Card>

          {/* Spectral Architect */}
          <Card className="glass-panel hover:border-primary/30 transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-primary/20 text-primary">
                  <Waves className="w-6 h-6" />
                </div>
              </div>
              <CardTitle className="font-headline text-xl">Spectral Architect</CardTitle>
              <CardDescription>Advanced resynthesis (Harmor style) to transform any sound into playable partial sets.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-secondary/50 rounded-xl border border-white/5 italic text-[11px] text-muted-foreground leading-snug">
                "Reconstructing partials using additive logic. Optimal for metallic synthesis and complex pad design."
              </div>
              <Button variant="outline" className="w-full border-primary/20 text-primary font-bold">
                Initialize Resynthesis
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
