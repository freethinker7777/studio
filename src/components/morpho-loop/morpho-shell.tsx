
"use client";

import React, { useState, createContext, useContext, useEffect } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { MorphoSidebar } from "./morpho-sidebar";
import { ProductionLab } from "./production-lab";
import { PerformanceView } from "./views/performance-view";
import { MixerView } from "./views/mixer-view";
import { MasteringView } from "./views/mastering-view";
import { LibraryView } from "./views/library-view";
import { TopBar } from "./top-bar";
import { FirebaseErrorListener } from "@/components/FirebaseErrorListener";

export type WorkstationWindow = "production" | "performance" | "mixing" | "mastering" | "library";

export interface SessionStem {
  id: string;
  name: string;
  type: string;
  audioData: string;
  color: "primary" | "accent" | "foreground" | "muted-foreground";
}

interface RecordedNote {
  padId: number;
  time: number;
  velocity: number;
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
  recordedPerformance: RecordedNote[];
  setRecordedPerformance: React.Dispatch<React.SetStateAction<RecordedNote[]>>;
  effortlessMode: boolean;
  setEffortlessMode: (val: boolean) => void;
}

const WorkstationContext = createContext<WorkstationContextType | null>(null);

export function useWorkstation() {
  const context = useContext(WorkstationContext);
  if (!context) throw new Error("useWorkstation must be used within a MorphoShell");
  return context;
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
  const [recordedPerformance, setRecordedPerformance] = useState<RecordedNote[]>([]);
  const [effortlessMode, setEffortlessMode] = useState(true);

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
    recordedPerformance,
    setRecordedPerformance,
    effortlessMode,
    setEffortlessMode,
  };

  return (
    <WorkstationContext.Provider value={value}>
      <SidebarProvider defaultOpen={true}>
        <div className="flex w-full h-screen overflow-hidden bg-background">
          <MorphoSidebar activeWindow={activeWindow} setActiveWindow={setActiveWindow} />
          <SidebarInset className="flex flex-col flex-1 overflow-hidden">
            <TopBar />
            <div className="flex-1 overflow-auto">
              {activeWindow === "production" && <ProductionLab />}
              {activeWindow === "performance" && <PerformanceView />}
              {activeWindow === "mixing" && <MixerView />}
              {activeWindow === "mastering" && <MasteringView />}
              {activeWindow === "library" && <LibraryView />}
            </div>
          </SidebarInset>
        </div>
        <FirebaseErrorListener />
      </SidebarProvider>
    </WorkstationContext.Provider>
  );
}
