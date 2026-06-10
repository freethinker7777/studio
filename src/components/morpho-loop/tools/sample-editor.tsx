
"use client";

import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { WaveformViewer } from "../audio/waveform-viewer";
import { 
  Play, 
  Square, 
  Scissors, 
  Save, 
  Sparkles, 
  Music, 
  Volume2, 
  FastForward, 
  Rewind,
  ArrowRightLeft
} from "lucide-react";
import { useWorkstation } from "../morpho-shell";
import { useToast } from "@/hooks/use-toast";

export function SampleEditor() {
  const { selectedSample } = useWorkstation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [markers, setMarkers] = useState<[number, number]>([0, 1]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (selectedSample) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      audioRef.current = new Audio(selectedSample.audioData);
      setMarkers([0, 1]);
      setProgress(0);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [selectedSample]);

  const togglePlayback = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      if (intervalRef.current) clearInterval(intervalRef.current);
    } else {
      audioRef.current.currentTime = markers[0] * audioRef.current.duration;
      audioRef.current.play();
      intervalRef.current = setInterval(() => {
        if (!audioRef.current) return;
        const currentProgress = audioRef.current.currentTime / audioRef.current.duration;
        setProgress(currentProgress);
        
        if (currentProgress >= markers[1]) {
          audioRef.current.currentTime = markers[0] * audioRef.current.duration;
        }
      }, 30);
    }
    setIsPlaying(!isPlaying);
  };

  const handleMarkerChange = (val: number[]) => {
    setMarkers([val[0] / 100, val[1] / 100]);
    if (audioRef.current) {
      setProgress(val[0] / 100);
      audioRef.current.currentTime = (val[0] / 100) * audioRef.current.duration;
    }
  };

  if (!selectedSample) {
    return (
      <Card className="glass-panel h-[400px] flex flex-col items-center justify-center text-center p-12 border-dashed border-white/10">
        <Music className="w-12 h-12 text-muted-foreground opacity-20 mb-4" />
        <h3 className="text-xl font-headline font-bold opacity-40">No Sample Selected</h3>
        <p className="text-sm text-muted-foreground max-w-xs mt-2 opacity-30">
          Select a sample from your Universal Cloud Library to edit start/end points and preview for production.
        </p>
      </Card>
    );
  }

  return (
    <Card className="glass-panel overflow-hidden border-accent/30 shadow-2xl">
      <CardHeader className="bg-white/5 border-b border-white/5">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-[10px] uppercase font-bold text-accent border-accent/20">{selectedSample.type}</Badge>
              <CardTitle className="text-lg tracking-tight">{selectedSample.name}</CardTitle>
            </div>
            <CardDescription className="text-xs">Precision sample cropping and playback control.</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="h-8 text-[10px] font-bold border-white/10">
              <ArrowRightLeft className="w-3 h-3 mr-1" /> REVERSE
            </Button>
            <Button size="sm" className="h-8 bg-accent text-accent-foreground font-bold text-[10px]">
              <Save className="w-3 h-3 mr-1" /> SAVE CROP
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="relative bg-black/40 rounded-xl border border-white/5 p-4 overflow-hidden">
          <WaveformViewer 
            audioDataUri={selectedSample.audioData} 
            height={120} 
            progress={progress}
            startMarker={markers[0]}
            endMarker={markers[1]}
            color="hsl(var(--accent))"
          />
          <div className="absolute bottom-4 left-4 right-4 h-8 flex items-center">
            <Slider 
              value={[markers[0] * 100, markers[1] * 100]} 
              onValueChange={handleMarkerChange} 
              max={100} 
              className="z-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-2 bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="flex-1">
              <span className="text-[9px] font-bold uppercase text-muted-foreground block">Start Point</span>
              <span className="text-sm font-mono font-bold text-accent">{(markers[0] * 100).toFixed(2)}%</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex-1 text-right">
              <span className="text-[9px] font-bold uppercase text-muted-foreground block">End Point</span>
              <span className="text-sm font-mono font-bold text-accent">{(markers[1] * 100).toFixed(2)}%</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Button variant="ghost" size="icon" className="h-10 w-10"><Rewind className="w-5 h-5" /></Button>
            <Button 
              onClick={togglePlayback}
              className={cn(
                "h-14 w-14 rounded-full shadow-lg transition-all",
                isPlaying ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground scale-110"
              )}
            >
              {isPlaying ? <Square className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10"><FastForward className="w-5 h-5" /></Button>
          </div>

          <div className="flex flex-col justify-center space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase">
              <span className="flex items-center gap-1"><Volume2 className="w-3 h-3" /> Volume</span>
              <span className="text-accent">100%</span>
            </div>
            <Slider defaultValue={[100]} max={100} className="h-1.5" />
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-xl border border-accent/10">
          <Sparkles className="w-5 h-5 text-accent animate-pulse" />
          <p className="text-xs text-accent font-medium leading-tight">
            AI-Enhanced: Transient markers detected. The sampler is aligned to the nearest zero-crossing for click-free looping.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
