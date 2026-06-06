"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  Edit3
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
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Neural Intelligence Core</h2>
          <p className="text-muted-foreground">Expert reasoning based on legacy synthesis, 3xOSC, and BeatSlicer architectures</p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 shadow-[0_0_15px_rgba(140,102,255,0.1)]">
          <Cpu className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-xs font-bold text-primary tracking-widest uppercase">Legacy Brain Sync: Pro 1.0</span>
        </div>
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
    </div>
  );
}
