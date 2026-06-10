
"use client";

import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Upload, Play, Square, Music, FileAudio, Sparkles, Scissors, Trash2, ArrowRight } from "lucide-react";
import { WaveformViewer } from "../audio/waveform-viewer";
import { useWorkstation } from "../morpho-shell";
import { cn } from "@/lib/utils";

export function ImportView() {
  const { projectSource, setProjectSource, isPlaying, setIsPlaying } = useWorkstation();
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (projectSource) {
      if (audioRef.current) audioRef.current.pause();
      audioRef.current = new Audio(projectSource);
      setProgress(0);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [projectSource]);

  useEffect(() => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
      intervalRef.current = setInterval(() => {
        if (audioRef.current) {
          setProgress(audioRef.current.currentTime / audioRef.current.duration);
        }
      }, 50);
    } else {
      audioRef.current.pause();
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
  }, [isPlaying, setIsPlaying]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        setProjectSource(e.target?.result as string);
        toast({ title: "Import Successful", description: `${file.name} is now loaded in the workspace.` });
      };
      reader.readAsDataURL(file);
    }
  };

  const clearSource = () => {
    setProjectSource(null);
    setFileName(null);
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col items-center text-center space-y-3 mb-12">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
          <FileAudio className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-4xl font-headline font-bold">Project Entry</h2>
        <p className="text-muted-foreground text-lg max-w-lg">Upload your track to start isolating stems, analyzing loops, or capturing unique performances.</p>
      </div>

      {!projectSource ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <Card className="glass-panel border-2 border-dashed border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-primary/40 transition-all cursor-pointer relative overflow-hidden group rounded-[2.5rem]">
            <CardContent className="h-80 flex flex-col items-center justify-center gap-6 p-8">
              <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                <Upload className="w-10 h-10 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-xl font-bold">New Audio Source</p>
                <p className="text-sm text-muted-foreground mt-2">WAV, MP3, M4A up to 100MB</p>
              </div>
              <Input 
                type="file" 
                accept="audio/*" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                onChange={handleFileChange} 
              />
            </CardContent>
          </Card>

          <div className="flex flex-col justify-center space-y-6">
            <h3 className="text-xl font-bold">Why upload?</h3>
            <ul className="space-y-4">
              {[
                { label: "AI Stem Isolation", desc: "Separate vocals, drums, and bass instantly." },
                { label: "Rhythmic Analysis", desc: "Extract BPM and transient markers." },
                { label: "Harmonic Capture", desc: "Identify chords and melodic keys." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight className="w-3.5 h-3.5 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <Card className="glass-panel overflow-hidden border-primary/20 bg-card/60 shadow-2xl rounded-[2.5rem]">
            <CardHeader className="p-8 pb-4 border-b border-white/5 bg-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center">
                    <Music className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-headline tracking-tight">{fileName}</CardTitle>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="outline" className="text-[10px] uppercase font-bold text-primary border-primary/20 bg-primary/5 px-3">Master Source</Badge>
                      <Badge variant="outline" className="text-[10px] uppercase font-bold text-accent border-accent/20">Synced</Badge>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={clearSource} className="h-12 w-12 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                  <Trash2 className="w-6 h-6" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              <div className="bg-black/60 rounded-3xl p-8 border border-white/5 shadow-inner">
                <WaveformViewer 
                  audioDataUri={projectSource} 
                  progress={progress} 
                  height={140} 
                  color="hsl(var(--primary))" 
                />
              </div>

              <div className="flex items-center justify-center gap-8">
                <Button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={cn(
                    "h-24 w-24 rounded-full shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all hover:scale-110",
                    isPlaying ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
                  )}
                >
                  {isPlaying ? <Square className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-2" />}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white/5 border-white/5 hover:bg-white/10 hover:border-primary/20 transition-all group rounded-2xl cursor-pointer">
                  <CardContent className="p-6 flex items-center gap-5">
                    <div className="p-4 rounded-xl bg-accent/20 text-accent group-hover:scale-110 transition-transform">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">Send to AI Lab</h4>
                      <p className="text-xs text-muted-foreground">Perform neural isolation or pattern mutation.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/5 hover:bg-white/10 hover:border-primary/20 transition-all group rounded-2xl cursor-pointer">
                  <CardContent className="p-6 flex items-center gap-5">
                    <div className="p-4 rounded-xl bg-primary/20 text-primary group-hover:scale-110 transition-transform">
                      <Music className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">Live Performance</h4>
                      <p className="text-xs text-muted-foreground">Capture unique freestyle drum patterns.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-3 gap-6">
             <div className="glass-panel p-6 rounded-2xl border-white/5 flex flex-col gap-2 items-center text-center">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Quality</span>
                <span className="text-lg font-mono font-bold">24-bit HD</span>
             </div>
             <div className="glass-panel p-6 rounded-2xl border-white/5 flex flex-col gap-2 items-center text-center">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">BPM</span>
                <span className="text-lg font-mono font-bold text-primary">124.0</span>
             </div>
             <div className="glass-panel p-6 rounded-2xl border-white/5 flex flex-col gap-2 items-center text-center">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Root Key</span>
                <span className="text-lg font-mono font-bold text-accent">Am</span>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
