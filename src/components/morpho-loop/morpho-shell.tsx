
"use client";

import React, { useState, createContext, useContext, useEffect, useCallback } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { MorphoSidebar } from "./morpho-sidebar";
import { ProductionLab } from "./production-lab";
import { PerformanceView } from "./views/performance-view";
import { MixerView } from "./views/mixer-view";
import { MasteringView } from "./views/mastering-view";
import { LibraryView } from "./views/library-view";
import { GuideView } from "./views/guide-view";
import { TopBar } from "./top-bar";
import { FirebaseErrorListener } from "@/components/FirebaseErrorListener";
import { PerformancePad, SequencerRow } from "./types";
import { motion, AnimatePresence } from "framer-motion";

export type WorkstationWindow = "production" | "performance" | "mixing" | "mastering" | "library" | "guide";

export interface SessionStem {
  id: string;
  name: string;
  type: string;
  audioData: string;
  color: "primary" | "accent" | "foreground" | "muted-foreground";
}

interface AnalysisMetadata {
  bpm: number;
  key: string;
  chords: string[];
  midiData?: string;
}

interface WorkstationContextType {
  bpm: number;
  setBpm: (bpm: number) => void;
  targetKey: string;
  setTargetKey: (key: string) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  isRecording: boolean;
  setIsRecording: (recording: boolean) => void;
  activeWindow: WorkstationWindow;
  setActiveWindow: (window: WorkstationWindow) => void;
  selectedSample: any | null;
  setSelectedSample: (sample: any | null) => void;
  projectSource: string | null;
  setProjectSource: (source: string | null) => void;
  sessionStems: SessionStem[];
  setSessionStems: (stems: SessionStem[]) => void;
  analysis: AnalysisMetadata | null;
  setAnalysis: (data: AnalysisMetadata | null) => void;
  effortlessMode: boolean;
  setEffortlessMode: (val: boolean) => void;
  
  // Real-time Engine
  performancePads: PerformancePad[];
  triggerPad: (id: string) => void;
  sequencerRows: SequencerRow[];
  toggleSequencerStep: (rowId: string, stepIdx: number) => void;
  setSequencerRows: React.Dispatch<React.SetStateAction<SequencerRow[]>>;
  activeStep: number;
}

const WorkstationContext = createContext<WorkstationContextType | null>(null);

export function useWorkstation() {
  const context = useContext(WorkstationContext);
  if (!context) throw new Error("useWorkstation must be used within a MorphoShell");
  return context;
}

function WindowWrapper({ children, title, id }: { children: React.ReactNode, title: string, id: string }) {
  return (
    <motion.div 
      key={id}
      initial={{ opacity: 0, scale: 0.98, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.02, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 flex flex-col h-full overflow-hidden"
    >
      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 md:p-8">
        <div className="max-w-[1600px] mx-auto min-h-full flex flex-col">
          <div className="glass-panel rounded-[2rem] md:rounded-[3rem] border-white/10 bg-black/40 shadow-2xl flex-1 flex flex-col overflow-hidden min-h-[600px]">
            <div className="p-4 md:p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-primary animate-pulse" />
                <h3 className="text-sm md:text-xl font-headline font-black uppercase tracking-widest italic">{title}</h3>
              </div>
              <div className="flex gap-2">
                <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-white/5" />
                <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-white/5" />
              </div>
            </div>
            <div className="flex-1 p-3 md:p-10 overflow-x-hidden">
              {children}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function MorphoShell() {
  const [activeWindow, setActiveWindow] = useState<WorkstationWindow>("production");
  const [bpm, setBpm] = useState(124);
  const [targetKey, setTargetKey] = useState("Am");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedSample, setSelectedSample] = useState<any | null>(null);
  const [projectSource, setProjectSource] = useState<string | null>(null);
  const [sessionStems, setSessionStems] = useState<SessionStem[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisMetadata | null>(null);
  const [effortlessMode, setEffortlessMode] = useState(true);

  // Performance Engine State
  const [activeStep, setActiveStep] = useState(0);
  const [performancePads, setPerformancePads] = useState<PerformancePad[]>([
    { id: "pad-1", label: "KICK A", category: "drum", isPlaying: false, triggerCount: 0 },
    { id: "pad-2", label: "SNARE A", category: "drum", isPlaying: false, triggerCount: 0 },
    { id: "pad-3", label: "CLAP A", category: "drum", isPlaying: false, triggerCount: 0 },
    { id: "pad-4", label: "HAT CL", category: "drum", isPlaying: false, triggerCount: 0 },
    { id: "pad-5", label: "SUB BASS", category: "bass", isPlaying: false, triggerCount: 0 },
    { id: "pad-6", label: "DEEP BS", category: "bass", isPlaying: false, triggerCount: 0 },
    { id: "pad-7", label: "PLUCK BS", category: "bass", isPlaying: false, triggerCount: 0 },
    { id: "pad-8", label: "FUZZ BS", category: "bass", isPlaying: false, triggerCount: 0 },
    { id: "pad-9", label: "LEAD A", category: "synth", isPlaying: false, triggerCount: 0 },
    { id: "pad-10", label: "LEAD B", category: "synth", isPlaying: false, triggerCount: 0 },
    { id: "pad-11", label: "PAD A", category: "synth", isPlaying: false, triggerCount: 0 },
    { id: "pad-12", label: "PAD B", category: "synth", isPlaying: false, triggerCount: 0 },
    { id: "pad-13", label: "RISER", category: "fx", isPlaying: false, triggerCount: 0 },
    { id: "pad-14", label: "FALL", category: "fx", isPlaying: false, triggerCount: 0 },
    { id: "pad-15", label: "HIT", category: "fx", isPlaying: false, triggerCount: 0 },
    { id: "pad-16", label: "NOISE", category: "fx", isPlaying: false, triggerCount: 0 },
  ]);

  const [sequencerRows, setSequencerRows] = useState<SequencerRow[]>([
    { id: "kick", label: "KICK", steps: Array(16).fill(false) },
    { id: "snare", label: "SNARE", steps: Array(16).fill(false) },
    { id: "bass", label: "BASS", steps: Array(16).fill(false) },
    { id: "synth", label: "SYNTH", steps: Array(16).fill(false) },
  ]);

  // Sequencer Logic
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      const stepInterval = (60 / bpm) / 4 * 1000;
      interval = setInterval(() => {
        setActiveStep(prev => (prev + 1) % 16);
      }, stepInterval);
    } else {
      setActiveStep(0);
    }
    return () => clearInterval(interval);
  }, [isPlaying, bpm]);

  const triggerPad = useCallback((id: string) => {
    setPerformancePads(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, isPlaying: true, triggerCount: p.triggerCount + 1 };
      }
      return p;
    }));
    setTimeout(() => {
      setPerformancePads(prev => prev.map(p => p.id === id ? { ...p, isPlaying: false } : p));
    }, 150);
  }, []);

  const toggleSequencerStep = useCallback((rowId: string, stepIdx: number) => {
    setSequencerRows(prev => prev.map(row => {
      if (row.id === rowId) {
        const nextSteps = [...row.steps];
        nextSteps[stepIdx] = !nextSteps[stepIdx];
        return { ...row, steps: nextSteps };
      }
      return row;
    }));
  }, []);

  const value = {
    bpm,
    setBpm,
    targetKey,
    setTargetKey,
    isPlaying,
    setIsPlaying,
    isRecording,
    setIsRecording,
    activeWindow,
    setActiveWindow,
    selectedSample,
    setSelectedSample,
    projectSource,
    setProjectSource,
    sessionStems,
    setSessionStems,
    analysis,
    setAnalysis,
    effortlessMode,
    setEffortlessMode,
    performancePads,
    triggerPad,
    sequencerRows,
    setSequencerRows,
    toggleSequencerStep,
    activeStep
  };

  return (
    <WorkstationContext.Provider value={value}>
      <SidebarProvider defaultOpen={true}>
        <div className="flex w-full h-screen overflow-hidden bg-background">
          <MorphoSidebar activeWindow={activeWindow} setActiveWindow={setActiveWindow} />
          <SidebarInset className="flex flex-col flex-1 overflow-hidden bg-black/20 backdrop-blur-3xl">
            <TopBar />
            <AnimatePresence mode="wait">
              {activeWindow === "production" && (
                <WindowWrapper id="production" title="Neural Signal Lab">
                  <ProductionLab />
                </WindowWrapper>
              )}
              {activeWindow === "performance" && (
                <WindowWrapper id="performance" title="Performance Hub">
                  <PerformanceView />
                </WindowWrapper>
              )}
              {activeWindow === "mixing" && (
                <WindowWrapper id="mixing" title="32-Bit Studio Mixer">
                  <MixerView />
                </WindowWrapper>
              )}
              {activeWindow === "mastering" && (
                <WindowWrapper id="mastering" title="Mastering Console">
                  <MasteringView />
                </WindowWrapper>
              )}
              {activeWindow === "library" && (
                <WindowWrapper id="library" title="Universal Cloud Inventory">
                  <LibraryView />
                </WindowWrapper>
              )}
              {activeWindow === "guide" && (
                <WindowWrapper id="guide" title="User Guide & Promotion">
                  <GuideView />
                </WindowWrapper>
              )}
            </AnimatePresence>
          </SidebarInset>
        </div>
        <FirebaseErrorListener />
      </SidebarProvider>
    </WorkstationContext.Provider>
  );
}
