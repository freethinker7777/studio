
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
  Save, 
  Sparkles, 
  Music, 
  Volume2, 
  FastForward, 
  Rewind,
  ArrowRightLeft,
  Timer,
  Hash
} from "lucide-react";
import { useWorkstation } from "../morpho-shell";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function SampleEditor() {
  const { selectedSample } = useWorkstation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [markers, setMarkers] = useState<[number, number]>([0, 1]);
  const [pitch, setPitch] = useState(0);
  const [speed, setSpeed] = useState(1);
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
      setSpeed(1);
      setPitch(0);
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
      audioRef.current.playbackRate = speed;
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

  const handleSpeedChange = (val: number[]) => {
    const newSpeed = val[0] / 100;
    setSpeed(newSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = newSpeed;
    }
  };

  if (!selectedSample) {
    return (
      <Card className="glass-panel h-[500px] flex flex-col items-center justify-center text-center p-12 border-dashed border-white/10 bg-gradient-to-b from-card to-background">
        <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <Music className="w-10 h-10 text-primary opacity-40" />
        </div>
        <h3 className="text-2xl font-headline font-bold mb-2">Editor Ready</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          Load a sample from your library to start transposing, time-stretching, and fine-tuning your AI stems.
        </p>
      </Card>
    );
  }

  return (
    <Card className="glass-panel overflow-hidden border-accent/20 shadow-2xl">
      <CardHeader className="bg-white/5 border-b border-white/5 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center border border-accent/20">
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <CardTitle className="text-xl tracking-tight">{selectedSample.name}</CardTitle>
                <Badge variant="outline" className="text-[9px] uppercase font-bold text-accent border-accent/20">
                  {selectedSample.key || 'Auto'}
                </Badge>
              </div>
              <CardDescription className="text-xs">Smart Player: BPM {selectedSample.bpm || 'Detecting...'}</CardDescription>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="font-bold text-[10px] h-9">
              <ArrowRightLeft className="w-3.5 h-3.5 mr-2" /> REVERSE
            </Button>
            <Button size="sm" className="h-9 bg-accent text-accent-foreground font-bold text-[10px] px-6">
              <Save className="w-3.5 h-3.5 mr-2" /> SAVE EDITS
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-8 space-y-8">
        <div className="relative bg-black/60 rounded-3xl border border-white/5 p-8 overflow-hidden shadow-inner">
          <WaveformViewer 
            audioDataUri={selectedSample.audioData} 
            height={160} 
            progress={progress}
            startMarker={markers[0]}
            endMarker={markers[1]}
            color="hsl(var(--accent))"
          />
          <div className="absolute bottom-6 left-8 right-8 h-12 flex items-center">
            <Slider 
              value={[markers[0] * 100, markers[1] * 100]} 
              onValueChange={(v) => setMarkers([v[0] / 100, v[1] / 100])} 
              max={100} 
              className="z-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 bg-white/5 p-6 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Hash className="w-3 h-3" /> Transpose
              </span>
              <span className="text-sm font-mono font-bold text-accent">{pitch > 0 ? `+${pitch}` : pitch} semitones</span>
            </div>
            <Slider value={[pitch + 12]} onValueChange={(v) => setPitch(v[0] - 12)} max={24} step={1} />
          </div>

          <div className="space-y-4 bg-white/5 p-6 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Timer className="w-3 h-3" /> Speed
              </span>
              <span className="text-sm font-mono font-bold text-accent">{speed.toFixed(2)}x</span>
            </div>
            <Slider value={[speed * 100]} onValueChange={handleSpeedChange} min={50} max={200} step={1} />
          </div>

          <div className="flex items-center justify-center gap-4">
            <Button variant="ghost" size="icon" className="h-12 w-12 hover:bg-white/5"><Rewind className="w-6 h-6" /></Button>
            <Button 
              onClick={togglePlayback}
              className={cn(
                "h-20 w-20 rounded-full shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-all transform hover:scale-105",
                isPlaying ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
              )}
            >
              {isPlaying ? <Square className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-12 w-12 hover:bg-white/5"><FastForward className="w-6 h-6" /></Button>
          </div>

          <div className="space-y-4 bg-white/5 p-6 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Volume2 className="w-3 h-3" /> Volume
              </span>
              <span className="text-sm font-mono font-bold text-foreground">100%</span>
            </div>
            <Slider defaultValue={[100]} max={100} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
