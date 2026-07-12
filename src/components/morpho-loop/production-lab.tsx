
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
    <div className="flex flex-col gap-4 md:gap-10 h-full max-w-full overflow-hidden">
      {/* Layman Header - Compact on Mobile */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 py-2 md:py-6 border-b border-white/5 shrink-0">
        <div className="space-y-1 md:space-y-4">
          <div className="flex items-center gap-2 md:gap-4">
             <div className="w-1.5 md:w-2.5 h-1.5 md:h-2.5 rounded-full bg-accent neon-pulse-accent" />
             <span className="text-[7px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-accent/90">MIR + Harmonic Resequencing</span>
          </div>
          <h2 className="text-2xl md:text-6xl font-headline font-black tracking-tighter uppercase italic leading-none">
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

      <Tabs defaultValue="source" className="w-full flex-1 flex flex-col overflow-hidden">
        {/* Step-by-Step Navigator - Horizontal Scrolling on Mobile */}
        <div className="flex overflow-x-auto no-scrollbar pb-4 shrink-0 -mx-2 px-2">
          <TabsList className="bg-white/5 border border-white/10 p-1 rounded-full shadow-2xl flex h-auto backdrop-blur-xl shrink-0">
            <TabsTrigger value="source" className="gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full data-[state=active]:bg-white/10 data-[state=active]:text-primary transition-all whitespace-nowrap">
              <FileAudio className="w-3.5 md:w-4 h-3.5 md:h-4" />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">1. Capture</span>
            </TabsTrigger>
            <TabsTrigger value="mir" className="gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full data-[state=active]:bg-accent/20 data-[state=active]:text-accent transition-all whitespace-nowrap">
              <Fingerprint className="w-3.5 md:w-4 h-3.5 md:h-4" />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">2. Analyze</span>
            </TabsTrigger>
            <TabsTrigger value="isolate" className="gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all whitespace-nowrap">
              <Layers className="w-3.5 md:w-4 h-3.5 md:h-4" />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">3. Unweave</span>
            </TabsTrigger>
            <TabsTrigger value="resequence" className="gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full data-[state=active]:bg-accent/10 data-[state=active]:text-accent transition-all whitespace-nowrap">
              <Waves className="w-3.5 md:w-4 h-3.5 md:h-4" />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">4. Resequence</span>
            </TabsTrigger>
            <TabsTrigger value="arrange" className="gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full data-[state=active]:bg-white/10 transition-all whitespace-nowrap">
              <Layout className="w-3.5 md:w-4 h-3.5 md:h-4" />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">5. Arrange</span>
            </TabsTrigger>
            <TabsTrigger value="report" className="gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full data-[state=active]:bg-white/10 transition-all whitespace-nowrap">
              <Brain className="w-3.5 md:w-4 h-3.5 md:h-4" />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">6. Cognition</span>
            </TabsTrigger>
          </TabsList>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-10">
          <TabsContent value="source" className="mt-0 outline-none">
            <ImportView />
          </TabsContent>
          <TabsContent value="mir" className="mt-0 outline-none">
            <StructuralAnalysisTool />
          </TabsContent>
          <TabsContent value="isolate" className="mt-0 outline-none">
            <StemSeparator />
          </TabsContent>
          <TabsContent value="resequence" className="mt-0 outline-none">
            <HarmonicWaveResequencer />
          </TabsContent>
          <TabsContent value="arrange" className="mt-0 outline-none">
            <CanvasView />
          </TabsContent>
          <TabsContent value="report" className="mt-0 outline-none">
            <AudioReasoningTool />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
