
"use client";

import React, { useEffect, useState } from "react";
import { useWorkstation } from "../morpho-shell";
import { 
  Play, 
  Pause, 
  RefreshCcw, 
  HelpCircle, 
  Activity, 
  Music, 
  Radio, 
  Mic, 
  Sliders, 
  Cable, 
  Disc, 
  Check, 
  ShieldCheck, 
  Zap 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { VocalProcessing } from "./VocalProcessing";
import { MidiDevice } from "../types";
import { cn } from "@/lib/utils";

export function PerformanceView() {
  const {
    isPlaying,
    setIsPlaying,
    bpm,
    setBpm,
    sequencerRows,
    toggleSequencerStep,
    activeStep,
    performancePads,
    triggerPad
  } = useWorkstation();

  const [activeHubTab, setActiveHubTab] = useState<"grid" | "vocal" | "midi">("grid");
  const [keyboardInfoVisible, setKeyboardInfoVisible] = useState(false);

  // MIDI Hardware & Controllers State
  const [midiDevices, setMidiDevices] = useState<MidiDevice[]>([
    { id: "midi-1", name: "Ableton Push 3 Standalone / DAW", manufacturer: "Ableton", state: "connected", connected: true },
    { id: "midi-2", name: "Novation Launchkey 37 Mk3 Keyboard", manufacturer: "Novation", state: "connected", connected: true },
    { id: "midi-3", name: "Akai Professional MPK Mini Mk3", manufacturer: "Akai", state: "disconnected", connected: false },
    { id: "midi-4", name: "Roland SP-404MKII Creative Sampler", manufacturer: "Roland", state: "connected", connected: true }
  ]);
  const [midiClockSync, setMidiClockSync] = useState(true);
  const [activeMidiChannel, setActiveMidiChannel] = useState(1);
  const [midiStatusMsg, setMidiStatusMsg] = useState("Web MIDI API: Active & Polling Hardware");

  // Map keyboard keys to trigger pads (Q-R, A-F, Z-V etc.)
  const keyMap: Record<string, string> = {
    "1": "pad-1", "2": "pad-2", "3": "pad-3", "4": "pad-4",
    "q": "pad-5", "w": "pad-6", "e": "pad-7", "r": "pad-8",
    "a": "pad-9", "s": "pad-10", "d": "pad-11", "f": "pad-12",
    "z": "pad-13", "x": "pad-14", "c": "pad-15", "v": "pad-16"
  };

  useEffect(() => {
    // Web MIDI API Hardware Discovery simulation
    if (typeof window !== 'undefined' && (navigator as any).requestMIDIAccess) {
      (navigator as any).requestMIDIAccess().then((midiAccess: any) => {
        setMidiStatusMsg("Hardware MIDI Access Granted · Clock Sync Enabled");
        midiAccess.onstatechange = (event: any) => {
          const port = event.port;
          setMidiDevices(prev => {
            const exists = prev.some(d => d.name === port.name);
            if (exists) {
              return prev.map(d => d.name === port.name ? { ...d, state: port.state, connected: port.state === "connected" } : d);
            } else {
              return [...prev, { id: `hw-${Date.now()}`, name: port.name || "External Controller", manufacturer: port.manufacturer || "MIDI", state: port.state, connected: port.state === "connected" }];
            }
          });
        };
      }).catch((err: any) => {
        console.warn("MIDI Access Denied or Not Supported:", err);
      });
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (keyMap[key] && activeHubTab === "grid") {
        e.preventDefault();
        triggerPad(keyMap[key]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [triggerPad, activeHubTab]);

  return (
    <div id="performance-view-container" className="flex flex-col gap-8 h-full max-w-7xl mx-auto p-4 md:p-8 animate-in fade-in duration-700">
      
      {/* Top Hub Switcher Navigation */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-black/40 border border-white/5 p-6 rounded-[2.5rem] backdrop-blur-md shadow-2xl">
        <div className="flex items-center gap-4 pl-2">
          <div className="w-3.5 h-3.5 rounded-full bg-primary neon-pulse" />
          <h3 className="text-xl font-black uppercase tracking-widest text-white italic">Performance Console</h3>
        </div>

        <div className="flex bg-zinc-950 p-2 rounded-2xl border border-white/10 gap-2 w-full lg:w-auto overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveHubTab("grid")}
            className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-3 cursor-pointer whitespace-nowrap ${
              activeHubTab === "grid"
                ? "bg-primary text-primary-foreground shadow-glow-primary"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Freestyle & Sequencer</span>
          </button>

          <button
            onClick={() => setActiveHubTab("vocal")}
            className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-3 cursor-pointer whitespace-nowrap ${
              activeHubTab === "vocal"
                ? "bg-cyan-500 text-black shadow-glow-accent"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>Vocal FX & AI Mastering</span>
          </button>

          <button
            onClick={() => setActiveHubTab("midi")}
            className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-3 cursor-pointer whitespace-nowrap ${
              activeHubTab === "midi"
                ? "bg-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Cable className="w-4 h-4" />
            <span>MIDI Hardware Sync</span>
          </button>
        </div>
      </div>

      {/* HUB TAB 1: FREESTYLE PADS & SEQUENCER */}
      {activeHubTab === "grid" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 animate-in slide-in-from-bottom-6 duration-500 pb-32">
          {/* Freestyle Pads */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="bg-black/40 border border-white/10 rounded-[4rem] p-8 md:p-12 shadow-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-40" />
              
              <div className="flex items-center justify-between mb-12 relative z-10">
                <div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter italic text-white leading-none">Freestyle Hub</h3>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-[0.3em] mt-2">Atomic Performance Sync Active</p>
                </div>
                
                <div className="hidden sm:flex items-center gap-4 bg-primary/10 px-6 py-3 rounded-full border border-primary/20">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary neon-pulse" />
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Atomic Sync Locked ({bpm} BPM)</span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 md:gap-8 relative z-10">
                {performancePads.map((pad) => {
                  const keys = Object.keys(keyMap);
                  const hotkey = keys.find(k => keyMap[k] === pad.id) || "";

                  let activePadStyle = "bg-primary text-primary-foreground border-primary shadow-glow-primary";
                  if (pad.category === "bass") activePadStyle = "bg-emerald-500 text-black border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.6)]";
                  if (pad.category === "synth") activePadStyle = "bg-cyan-500 text-black border-cyan-400 shadow-glow-accent";
                  if (pad.category === "fx") activePadStyle = "bg-purple-500 text-white border-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.6)]";

                  return (
                    <button
                      key={pad.id}
                      onClick={() => triggerPad(pad.id)}
                      className={cn(
                        "aspect-square rounded-3xl md:rounded-[2.5rem] border flex flex-col justify-between p-4 md:p-6 transition-all transform active:scale-95 select-none touch-none",
                        pad.isPlaying ? activePadStyle : "bg-white/[0.03] border-white/5 text-zinc-500 hover:bg-white/10 hover:border-white/20"
                      )}
                    >
                      <div className="flex justify-between items-start w-full">
                        <span className="text-[10px] font-black uppercase opacity-60">
                          {hotkey.toUpperCase()}
                        </span>
                        <span className={cn(
                          "text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter",
                          pad.isPlaying ? "bg-black/20" : "bg-white/5"
                        )}>
                          {pad.category}
                        </span>
                      </div>
                      <div className="w-full text-left">
                        <h5 className="text-[11px] md:text-sm font-black uppercase tracking-tight leading-none truncate">
                          {pad.label}
                        </h5>
                        {pad.triggerCount > 0 && (
                          <span className="text-[9px] font-mono opacity-50 mt-2 block">
                            Hits: {pad.triggerCount}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 flex justify-between items-center border-t border-white/10 pt-8 relative z-10">
                <button
                  onClick={() => setKeyboardInfoVisible(!keyboardInfoVisible)}
                  className="text-[11px] font-black text-zinc-500 hover:text-primary uppercase tracking-[0.3em] flex items-center gap-3 transition-colors"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>{keyboardInfoVisible ? "Hide Hotkeys" : "Keyboard Controls"}</span>
                </button>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-zinc-600 uppercase font-black">Signal_Ready</span>
                </div>
              </div>

              <AnimatePresence>
                {keyboardInfoVisible && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="bg-black/60 border border-white/10 rounded-[2.5rem] p-6 mt-6 space-y-4 relative z-10"
                  >
                    <h6 className="text-[11px] font-black text-white uppercase tracking-[0.4em] mb-2">Drum-Pad Bindings:</h6>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-[10px] font-mono text-zinc-400">
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex justify-between"><span>Drums:</span> <span className="text-primary font-black">1 - 4</span></div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex justify-between"><span>Bass:</span> <span className="text-emerald-400 font-black">Q - R</span></div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex justify-between"><span>Synths:</span> <span className="text-cyan-400 font-black">A - F</span></div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex justify-between"><span>FX:</span> <span className="text-purple-400 font-black">Z - V</span></div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Step Sequencer */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-black/60 border border-white/10 rounded-[4rem] p-8 md:p-12 shadow-inner h-full flex flex-col">
              <div className="flex justify-between items-center mb-10 flex-wrap gap-6 border-b border-white/5 pb-8">
                <div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter italic text-white">Pattern Logic</h3>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.3em] mt-2">Real-Time Sequence Playback</p>
                </div>

                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={cn(
                    "h-20 w-20 rounded-full transition-all flex items-center justify-center hover:scale-110 active:scale-95 shadow-3xl",
                    isPlaying
                      ? "bg-destructive text-white shadow-[0_0_30px_rgba(239,68,68,0.4)]"
                      : "bg-primary text-primary-foreground shadow-glow-primary"
                  )}
                >
                  {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
                </button>
              </div>

              <div className="bg-zinc-950 border border-white/5 rounded-[2.5rem] p-6 mb-10">
                <div className="flex justify-between items-center text-[10px] font-black text-zinc-500 mb-4 uppercase tracking-[0.3em]">
                  <span>Project Tempo</span>
                  <span className="text-primary font-mono text-xl">{bpm} BPM</span>
                </div>
                <div className="px-2">
                  <input
                    type="range" min="60" max="180" step="1" value={bpm}
                    onChange={(e) => setBpm(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>
              </div>

              <div className="space-y-6 flex-1">
                {sequencerRows.map((row) => (
                  <div key={row.id} className="space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest px-1">
                      <span className="text-zinc-400">{row.label}</span>
                      <span className="text-zinc-700 font-mono">01_OUT</span>
                    </div>
                    
                    <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(16, minmax(0, 1fr))" }}>
                      {row.steps.map((step, stepIdx) => {
                        const isCurrentStep = activeStep === stepIdx && isPlaying;
                        let stepBg = step ? (
                          row.id === "kick" ? "bg-primary shadow-glow-primary" :
                          row.id === "snare" ? "bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.4)]" :
                          row.id === "bass" ? "bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.4)]" :
                          "bg-cyan-400 shadow-glow-accent"
                        ) : "bg-white/[0.03] border-white/5 hover:bg-white/5";

                        return (
                          <button
                            key={stepIdx}
                            onClick={() => toggleSequencerStep(row.id, stepIdx)}
                            className={cn(
                              "aspect-square rounded-lg border transition-all cursor-pointer",
                              stepBg,
                              isCurrentStep && "ring-2 ring-white ring-offset-4 ring-offset-black scale-125 z-10"
                            )}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-10 mt-10">
                <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Active Matrix Matrix v4.2</span>
                <div className="flex items-center gap-3 bg-zinc-950 px-5 py-2.5 rounded-full border border-white/5 text-[9px] font-black text-zinc-500 uppercase tracking-[0.2em]">
                  <Radio className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Stereo Master Out</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HUB TAB 2: VOCAL FX & AI MASTERING SUITE */}
      {activeHubTab === "vocal" && (
        <div className="pb-32">
          <VocalProcessing />
        </div>
      )}

      {/* HUB TAB 3: MIDI CONTROLLER SYNC */}
      {activeHubTab === "midi" && (
        <div className="bg-black/60 border border-emerald-500/20 rounded-[4rem] p-10 md:p-16 shadow-3xl backdrop-blur-xl animate-in fade-in duration-500 space-y-12 pb-32">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 border-b border-white/10 pb-12">
            <div className="flex items-center gap-8">
              <div className="p-6 bg-emerald-500/10 text-emerald-400 rounded-3xl border border-emerald-500/20 shadow-2xl">
                <Cable className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-4xl font-black uppercase tracking-tighter text-white italic leading-none">Universal Bridge</h3>
                <p className="text-[11px] font-mono text-emerald-400 uppercase tracking-[0.4em] mt-3">{midiStatusMsg}</p>
              </div>
            </div>

            <div className="flex items-center gap-6 bg-zinc-950 px-8 py-5 rounded-full border border-white/5 shadow-inner">
              <span className="text-xs font-black text-zinc-500 uppercase tracking-widest">Clock Sync</span>
              <button
                onClick={() => setMidiClockSync(!midiClockSync)}
                className={cn(
                  "px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
                  midiClockSync ? "bg-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.5)]" : "bg-zinc-800 text-zinc-500"
                )}
              >
                {midiClockSync ? `LOCKED (${bpm} BPM)` : "DISABLED"}
              </button>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h4 className="text-[11px] font-black uppercase tracking-[0.5em] text-zinc-400">External Hardware Detection</h4>
              <Badge variant="outline" className="border-emerald-500/20 text-emerald-400 uppercase font-bold text-[9px]">{midiDevices.length} Detected</Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {midiDevices.map((dev) => (
                <div
                  key={dev.id}
                  className={cn(
                    "p-8 rounded-[2.5rem] border flex flex-col justify-between gap-8 transition-all relative overflow-hidden",
                    dev.connected
                      ? "bg-emerald-500/5 border-emerald-500/20 shadow-2xl"
                      : "bg-white/[0.02] border-white/5 opacity-50"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{dev.manufacturer}</span>
                    <div className={cn(
                      "w-3 h-3 rounded-full",
                      dev.connected ? "bg-emerald-400 neon-pulse shadow-glow-accent" : "bg-zinc-700"
                    )} />
                  </div>

                  <div>
                    <h5 className="text-lg font-black text-white leading-tight uppercase italic">{dev.name}</h5>
                    <span className="text-[10px] font-mono text-zinc-500 mt-2 block uppercase font-bold">Signal: {dev.state}</span>
                  </div>

                  <button
                    onClick={() => {
                      setMidiDevices(devices => devices.map(d => d.id === dev.id ? { ...d, connected: !d.connected, state: !d.connected ? "connected" : "disconnected" } : d));
                    }}
                    className={cn(
                      "w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all",
                      dev.connected
                        ? "bg-white/5 text-zinc-400 hover:bg-destructive hover:text-white"
                        : "bg-emerald-500 text-black hover:scale-105"
                    )}
                  >
                    {dev.connected ? "Disconnect" : "Connect"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-10 border-t border-white/10">
            <div className="bg-zinc-950 p-8 rounded-[2.5rem] border border-white/5 space-y-6">
              <span className="text-[11px] font-black text-zinc-500 uppercase tracking-[0.4em] block">Active Channel</span>
              <div className="flex gap-2">
                {[1, 2, 10, "ALL"].map((ch) => (
                  <button
                    key={ch}
                    onClick={() => setActiveMidiChannel(ch === "ALL" ? 0 : Number(ch))}
                    className={cn(
                      "flex-1 py-4 rounded-xl font-black text-xs transition-all",
                      (ch === "ALL" && activeMidiChannel === 0) || activeMidiChannel === ch
                        ? "bg-primary text-primary-foreground shadow-glow-primary"
                        : "bg-white/5 text-zinc-500 hover:text-white"
                    )}
                  >
                    {ch === "ALL" ? ch : `CH ${ch}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-zinc-950 p-8 rounded-[2.5rem] border border-white/5 flex flex-col justify-center">
              <span className="text-[11px] font-black text-zinc-500 uppercase tracking-[0.4em] block mb-4">CC Mapping</span>
              <button
                className="w-full py-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500 hover:text-black font-black text-[10px] uppercase tracking-[0.2em] transition-all"
              >
                Learn Hardware CC
              </button>
            </div>

            <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/20 flex flex-col justify-center">
              <span className="text-[11px] font-black text-primary uppercase tracking-[0.4em] block mb-2">DSP Engine</span>
              <div className="flex items-end gap-3">
                <span className="text-3xl font-black text-white italic tracking-tighter">0.8ms</span>
                <span className="text-[10px] font-bold text-primary mb-1 uppercase">Ultra Low Latency</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default PerformanceView;
