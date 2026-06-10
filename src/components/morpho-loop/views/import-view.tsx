"use client";

import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Upload, Play, Square, Music, FileAudio, Sparkles, Scissors, Trash2 } from "lucide-react";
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
        toast({ title: "File Imported", description: `${file.name} is ready for processing.` });
      };
      reader.readAsDataURL(file);
    }
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const clearSource = () => {
    setProjectSource(null);
    setFileName(null);
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h2 className="text-3xl font-headline font-bold">Source Material</h2>
        <p className="text-muted-foreground">Upload your track to start isolating stems or performing unique drum patterns over it.</p>
      </div>

      {!projectSource ? (
        <Card className="glass-panel border-dashed border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all cursor-pointer relative overflow-hidden group">
          <CardContent className="h-64 flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            <div className="text-center">
              <p className="text-lg font-bold">Click or Drag to Upload Audio</p>
              <p className="text-sm text-muted-foreground">WAV, MP3, M4A up to 100MB</p>
            </div>
            <Input 
              type="file" 
              accept="audio/*" 
              className="absolute inset-0 opacity-0 cursor-pointer" 
              onChange={handleFileChange} 
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="glass-panel overflow-hidden border-primary/40 shadow-2xl">
            <CardHeader className="bg-white/5 border-b border-white/5 flex flex-row items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <FileAudio className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">{fileName}</CardTitle>
                  <CardDescription className="text-xs uppercase font-bold text-primary">Master Source Loaded</CardDescription>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={clearSource} className="text-muted-foreground hover:text-destructive">
                <Trash2 className="w-5 h-5" />
              </Button>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="bg-black/40 rounded-2xl p-6 border border-white/5">
                <WaveformViewer 
                  audioDataUri={projectSource} 
                  progress={progress} 
                  height={120} 
                  color="hsl(var(--primary))" 
                />
              </div>

              <div className="flex items-center justify-center gap-6">
                <Button 
                  onClick={togglePlayback}
                  className={cn(
                    "h-16 w-16 rounded-full shadow-2xl transition-all hover:scale-105",
                    isPlaying ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
                  )}
                >
                  {isPlaying ? <Square className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-white/5 border-white/5 hover:bg-white/10 transition-all group">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-accent/20 text-accent">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm">Send to Neural Lab</h4>
                      <p className="text-[10px] text-muted-foreground">Perform stem isolation on this track.</p>
                    </div>
                    <Button variant="ghost" size="icon" className="group-hover:text-accent">
                      <Scissors className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/5 hover:bg-white/10 transition-all group">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary/20 text-primary">
                      <Music className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm">Sequence Drum Pattern</h4>
                      <p className="text-[10px] text-muted-foreground">Play unique patterns over this track.</p>
                    </div>
                    <Button variant="ghost" size="icon" className="group-hover:text-primary">
                      <Play className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="glass-panel p-4 rounded-xl border-white/5 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Format</span>
                <span className="text-sm font-mono font-bold">WAV / 24-bit / 48kHz</span>
             </div>
             <div className="glass-panel p-4 rounded-xl border-white/5 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Est. BPM</span>
                <span className="text-sm font-mono font-bold text-primary">124.00</span>
             </div>
             <div className="glass-panel p-4 rounded-xl border-white/5 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Est. Key</span>
                <span className="text-sm font-mono font-bold text-accent">Am</span>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
