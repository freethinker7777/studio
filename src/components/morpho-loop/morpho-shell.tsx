
"use client";

import React, { useState, createContext, useContext } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { MorphoSidebar } from "./morpho-sidebar";
import { ProductionView } from "./views/production-view";
import { MixerView } from "./views/mixer-view";
import { MasteringView } from "./views/mastering-view";
import { LibraryView } from "./views/library-view";
import { TopBar } from "./top-bar";
import { FirebaseErrorListener } from "@/components/FirebaseErrorListener";

export type WorkstationWindow = "production" | "mixing" | "mastering" | "library";

interface WorkstationContextType {
  bpm: number;
  setBpm: (bpm: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  activeWindow: WorkstationWindow;
  setActiveWindow: (window: WorkstationWindow) => void;
  selectedSample: any | null;
  setSelectedSample: (sample: any | null) => void;
}

const WorkstationContext = createContext<WorkstationContextType | null>(null);

export function useWorkstation() {
  const context = useContext(WorkstationContext);
  if (!context) throw new Error("useWorkstation must be used within a MorphoShell");
  return context;
}

export function MorphoShell() {
  // Default to library for immediate access to samples, or production/neural
  const [activeWindow, setActiveWindow] = useState<WorkstationWindow>("production");
  const [bpm, setBpm] = useState(128);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedSample, setSelectedSample] = useState<any | null>(null);

  const value = {
    bpm,
    setBpm,
    isPlaying,
    setIsPlaying,
    activeWindow,
    setActiveWindow,
    selectedSample,
    setSelectedSample,
  };

  return (
    <WorkstationContext.Provider value={value}>
      <SidebarProvider defaultOpen={true}>
        <div className="flex w-full h-screen overflow-hidden bg-background">
          <MorphoSidebar activeWindow={activeWindow} setActiveWindow={setActiveWindow} />
          <SidebarInset className="flex flex-col flex-1 overflow-hidden">
            <TopBar />
            <div className="flex-1 overflow-auto px-6 py-8">
              {activeWindow === "production" && <ProductionView />}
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
