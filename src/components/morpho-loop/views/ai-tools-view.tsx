"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  AudioWaveform, 
  Music, 
  Settings2, 
  Cpu, 
  Combine, 
  Split,
  Binary,
  BookOpen,
  Sparkles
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
          <h2 className="text-3xl font-headline font-bold">Neural Engine</h2>
          <p className="text-muted-foreground">Generative audio intelligence and professional harmonic reasoning</p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
          <Cpu className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-xs font-bold text-primary tracking-widest uppercase">Gig Bag AI Sync: Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Stem Isolation */}
        <Card className="glass-panel hover:border-primary/30 transition-all duration-300">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Split className="w-6 h-6" />
              </div>
              {isProcessing && <span className="text-[10px] font-mono animate-pulse">ANALYZING SPECTRUM...</span>}
            </div>
            <CardTitle className="font-headline text-xl">AI Stem Isolation</CardTitle>
            <CardDescription>Separate vocals, drums, and instruments with reasoning-based spectral analysis.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-6 border-2 border-dashed border-white/10 rounded-xl bg-white/5 flex flex-col items-center justify-center gap-3">
              <AudioWaveform className="w-10 h-10 text-muted-foreground opacity-30" />
              <p className="text-sm text-muted-foreground text-center">Drop your sample here (WAV, MP3, FLAC)</p>
              <Button variant="secondary" size="sm">Browse Files</Button>
            </div>
            {isProcessing && <Progress value={progress} className="h-1" />}
            <Button 
              className="w-full bg-primary text-primary-foreground font-bold" 
              onClick={simulateProcessing}
              disabled={isProcessing}
            >
              {isProcessing ? "Processing Neurons..." : "Isolate Stems"}
            </Button>
          </CardContent>
        </Card>

        {/* Pattern Extraction */}
        <Card className="glass-panel hover:border-accent/30 transition-all duration-300">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-accent/20 text-accent">
                <Binary className="w-6 h-6" />
              </div>
            </div>
            <CardTitle className="font-headline text-xl">Pattern Extraction</CardTitle>
            <CardDescription>Convert rhythmic audio elements into editable MIDI sequences using AI reasoning.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-secondary/50 rounded-lg border border-white/5">
                <span className="text-[10px] font-bold text-muted-foreground uppercase block mb-1">Source</span>
                <span className="text-sm font-medium">DrumLoop_128_F.wav</span>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg border border-white/5">
                <span className="text-[10px] font-bold text-muted-foreground uppercase block mb-1">Resolution</span>
                <span className="text-sm font-medium">1/16 Quantized</span>
              </div>
            </div>
            <Button className="w-full border-accent/20 text-accent hover:bg-accent/10 font-bold">
              Extract MIDI Patterns
            </Button>
          </CardContent>
        </Card>

        {/* Harmonic Intelligence */}
        <Card className="glass-panel border-primary/40 shadow-[0_0_30px_rgba(140,102,255,0.1)]">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Settings2 className="w-6 h-6" />
              </div>
              <Sparkles className="w-4 h-4 text-accent animate-spin-slow" />
            </div>
            <CardTitle className="font-headline text-xl">Gig Bag Harmonic Brain</CardTitle>
            <CardDescription>Intelligent harmonization using our "Picture Chord" database of 500+ professional keyboard voicings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="flex-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase block">Detected Key</span>
                <span className="text-lg font-headline font-bold">C Minor</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="flex-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase block">Target Key</span>
                <span className="text-lg font-headline font-bold text-accent">G Major</span>
              </div>
            </div>
            <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
              <p className="text-[11px] text-primary leading-tight font-medium">
                Locked to "Gig Bag Series" voicing standards. All output will adhere to professional naming conventions (e.g. minor7b5 vs ø7).
              </p>
            </div>
            <Button className="w-full bg-primary text-primary-foreground font-bold flex gap-2">
              <BookOpen className="w-4 h-4" /> Reference Gig Bag Library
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
            <CardDescription>Maintain your original groove while evolving rhythmic structures and stylistic variations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium px-1">
                <span>Mutation Intensity</span>
                <span className="text-accent">65%</span>
              </div>
              <Progress value={65} className="h-1.5" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 text-xs">Swing Variations</Button>
              <Button variant="outline" className="flex-1 text-xs">Ghost Notes</Button>
            </div>
            <Button className="w-full border-accent/20 text-accent hover:bg-accent/10 font-bold">
              Generate Evolutions
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
