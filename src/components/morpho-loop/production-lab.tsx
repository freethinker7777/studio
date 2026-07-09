
"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImportView } from "./views/import-view";
import { StructuralAnalysisTool } from "./tools/structural-analysis-tool";
import { StemSeparator } from "./tools/stem-separator";
import { HarmonicWaveResequencer } from "./tools/harmonic-wave-resequencer";
import { CanvasView } from "./views/canvas-view";
import { AudioReasoningTool } from "./tools/audio-reasoning-tool";
import { 
  FileAudio, 
  Brain, 
  Layers, 
  Waves, 
  Layout, 
  Activity,
  Fingerprint
} from "lucide-react";

export function ProductionLab() {
  return (
    <div className="flex flex-col gap-6 md:gap-10 h-full max-w-full">
      {/* Layman Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 py-6 border-b border-white/5">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="w-2.5 h-2.5 rounded-full bg-accent neon-pulse-accent" />
             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent/90">MIR + Harmonic Resequencing Stack</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Signal<span className="text-primary neon-text-primary">Studio</span>
          </h2>
        </div>
        
        <div className="hidden lg:flex gap-6">
           <div className="bg-white/5 px-8 py-4 rounded-[2rem] flex items-center gap-6 border border-white/10">
              <Activity className="w-6 h-6 text-accent animate-pulse" />
              <div className="flex flex-col">
                 <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em]">Signal Status</span>
                 <span className="text-lg font-black font-mono neon-text-accent tracking-tighter uppercase">HD Neural Active</span>
              </div>
           </div>
        </div>
      </div>

      <Tabs defaultValue="source" className="w-full flex-1 flex flex-col">
        {/* Step-by-Step Navigator */}
        <div className="flex overflow-x-auto no-scrollbar pb-6 -mx-2 px-2">
          <TabsList className="bg-white/5 border border-white/10 p-1.5 rounded-full shadow-2xl flex h-auto backdrop-blur-xl shrink-0">
            <TabsTrigger value="source" className="gap-2 px-6 py-3 rounded-full data-[state=active]:bg-white/10 data-[state=active]:text-primary transition-all">
              <FileAudio className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">1. Capture</span>
            </TabsTrigger>
            <TabsTrigger value="mir" className="gap-2 px-6 py-3 rounded-full data-[state=active]:bg-accent/20 data-[state=active]:text-accent transition-all">
              <Fingerprint className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">2. Analyze</span>
            </TabsTrigger>
            <TabsTrigger value="isolate" className="gap-2 px-6 py-3 rounded-full data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all">
              <Layers className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">3. Unweave</span>
            </TabsTrigger>
            <TabsTrigger value="resequence" className="gap-2 px-6 py-3 rounded-full data-[state=active]:bg-accent/10 data-[state=active]:text-accent transition-all">
              <Waves className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">4. Resequence</span>
            </TabsTrigger>
            <TabsTrigger value="arrange" className="gap-2 px-6 py-3 rounded-full data-[state=active]:bg-white/10 transition-all">
              <Layout className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">5. Arrange</span>
            </TabsTrigger>
            <TabsTrigger value="report" className="gap-2 px-6 py-3 rounded-full data-[state=active]:bg-white/10 transition-all">
              <Brain className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">6. Cognition</span>
            </TabsTrigger>
          </TabsList>
        </div>
        
        <div className="flex-1 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
          <TabsContent value="source" className="mt-0 h-full">
            <ImportView />
          </TabsContent>
          <TabsContent value="mir" className="mt-0 h-full">
            <StructuralAnalysisTool />
          </TabsContent>
          <TabsContent value="isolate" className="mt-0 h-full">
            <StemSeparator />
          </TabsContent>
          <TabsContent value="resequence" className="mt-0 h-full">
            <HarmonicWaveResequencer />
          </TabsContent>
          <TabsContent value="arrange" className="mt-0 h-full">
            <CanvasView />
          </TabsContent>
          <TabsContent value="report" className="mt-0 h-full">
            <AudioReasoningTool />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
