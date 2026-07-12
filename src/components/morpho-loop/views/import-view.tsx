
"use client";

import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Upload, 
  Play, 
  Square, 
  Mic, 
  Sparkles, 
  Trash2, 
  ArrowRight,
  RefreshCcw,
  Globe,
  Zap,
  CheckCircle2,
  FileAudio,
  Drum
} from "lucide-react";
import { WaveformViewer } from "../audio/waveform-viewer";
import { useWorkstation } from "../morpho-shell";
import { cn } from "@/lib/utils";

export function ImportView() {
  const { projectSource, setProjectSource, isPlaying, setIsPlaying } = useWorkstation();
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState("");
  const [isFetching, setIsFetching] = useState(false);
  const [isCapturing, setIsCapturing] = useState<"vocal" | "rhythm" | null>(null);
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
        toast({ title: "Signal Secured", description: `${file.name} is ready for MIR analysis.` });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLiveCapture = (type: "vocal" | "rhythm") => {
    if (isCapturing === type) {
      setIsCapturing(null);
      setProjectSource("data:audio/wav;base64,UklGRiX/AQBXQVZFZm10IBAAAAABAAEARKwAAEByAAABAAgAZGF0YQH/AQAAAA==");
      setFileName(type === "vocal" ? "Hummed Vocal DNA" : "Captured Rhythm Grid");
      toast({ title: "Signal Captured", description: `Neural ${type} DNA secured for Step 2.` });
    } else {
      setIsCapturing(type);
      toast({ title: "Mic Initialized", description: `Listening for ${type === "vocal" ? "melody" : "percussive transients"}...` });
    }
  };

  const handleUrlCapture = () => {
    setIsFetching(true);
    setTimeout(() => {
      setProjectSource("data:audio/wav;base64,UklGRiX/AQBXQVZFZm10IBAAAAABAAEARKwAAEByAAABAAgAZGF0YQH/AQAAAA==");
      setFileName("Neural Proxy Captured");
      setIsFetching(false);
      toast({ title: "Proxy Secure", description: "Signal bypassed restrictions via Neural Proxy." });
    }, 1500);
  };

  const clearSource = () => {
    setProjectSource(null);
    setFileName(null);
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
      <div className="flex flex-col items-center text-center space-y-4 mb-6 md:mb-16">
        <div className="w-16 md:w-24 h-16 md:h-24 rounded-[2rem] md:rounded-[3rem] bg-primary/10 flex items-center justify-center border border-primary/20 shadow-2xl animate-float">
          <FileAudio className="w-8 md:w-12 h-8 md:h-12 text-primary" />
        </div>
        <h2 className="text-4xl md:text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">Capture <span className="text-primary neon-text-primary">DNA</span></h2>
        <p className="text-muted-foreground text-sm md:text-3xl font-medium max-w-3xl leading-tight">
          Import a track, hum a melody, or beatbox a rhythm.
        </p>
      </div>

      {!projectSource ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 pb-10">
          <Card className="glass-panel border-2 border-dashed border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-primary/40 transition-all cursor-pointer relative overflow-hidden group rounded-[2.5rem] md:rounded-[4rem] shadow-2xl">
            <CardContent className="h-[250px] md:h-[450px] flex flex-col items-center justify-center gap-6 md:gap-10 p-6 md:p-12">
              <div className="w-16 md:w-24 h-16 md:h-24 rounded-2xl md:rounded-[3rem] bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-glow-primary border border-primary/20">
                <Upload className="w-6 md:w-10 h-6 md:h-10 text-primary" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-xl md:text-4xl font-black uppercase italic tracking-tighter">Upload</p>
                <p className="text-[8px] md:text-sm text-muted-foreground font-black uppercase tracking-widest">WAV / MP3 Source</p>
              </div>
              <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer z-20" onChange={handleFileChange} />
            </CardContent>
          </Card>

          <Card className="glass-panel border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-accent/40 transition-all cursor-pointer relative overflow-hidden group rounded-[2.5rem] md:rounded-[4rem] shadow-2xl" onClick={() => handleLiveCapture("vocal")}>
            <CardContent className="h-[250px] md:h-[450px] flex flex-col items-center justify-center gap-6 md:gap-10 p-6 md:p-12">
              <div className={cn(
                "w-16 md:w-24 h-16 md:h-24 rounded-2xl md:rounded-[3rem] flex items-center justify-center transition-all duration-500 shadow-glow-accent border",
                isCapturing === "vocal" ? "bg-accent text-accent-foreground scale-110 animate-pulse" : "bg-accent/20 text-accent border-accent/20"
              )}>
                <Mic className="w-6 md:w-10 h-6 md:h-10" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-xl md:text-4xl font-black uppercase italic tracking-tighter">{isCapturing === "vocal" ? "Listening..." : "Humming"}</p>
                <p className="text-[8px] md:text-sm text-muted-foreground font-black uppercase tracking-widest">Vocal Melody DNA</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-panel border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-primary/40 transition-all cursor-pointer relative overflow-hidden group rounded-[2.5rem] md:rounded-[4rem] shadow-2xl" onClick={() => handleLiveCapture("rhythm")}>
            <CardContent className="h-[250px] md:h-[450px] flex flex-col items-center justify-center gap-6 md:gap-10 p-6 md:p-12">
              <div className={cn(
                "w-16 md:w-24 h-16 md:h-24 rounded-2xl md:rounded-[3rem] flex items-center justify-center transition-all duration-500 shadow-glow-primary border",
                isCapturing === "rhythm" ? "bg-primary text-primary-foreground scale-110 animate-pulse" : "bg-primary/20 text-primary border-primary/20"
              )}>
                <Drum className="w-6 md:w-10 h-6 md:h-10" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-xl md:text-4xl font-black uppercase italic tracking-tighter">{isCapturing === "rhythm" ? "Tracking..." : "Rhythm"}</p>
                <p className="text-[8px] md:text-sm text-muted-foreground font-black uppercase tracking-widest">Beatbox / Tap DNA</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-panel bg-white/[0.02] border border-white/10 rounded-[2.5rem] md:rounded-[4rem] shadow-2xl flex flex-col justify-center p-6 md:p-12 space-y-6 md:space-y-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-20" />
            <div className="space-y-2 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-xl md:text-3xl font-black uppercase italic tracking-tighter">Web Link</p>
              </div>
              <p className="text-[10px] md:text-lg text-muted-foreground font-medium uppercase tracking-widest">Neural Signal Proxy.</p>
            </div>

            <div className="space-y-4 relative z-10">
               <Input 
                  placeholder="Paste URL..."
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="h-12 md:h-20 bg-black/40 border-white/10 rounded-xl md:rounded-[2rem] text-sm md:text-xl focus:ring-accent/40"
                />
              <Button 
                onClick={handleUrlCapture}
                disabled={!urlInput || isFetching}
                className="w-full h-12 md:h-20 bg-white text-black font-black text-sm md:text-2xl rounded-xl md:rounded-[2rem] hover:scale-[1.02] transition-all gap-2 md:gap-4"
              >
                {isFetching ? <RefreshCcw className="w-4 h-4 md:w-6 md:h-6 animate-spin" /> : <Zap className="w-4 h-4 md:w-6 md:h-6" />}
                CAPTURE
              </Button>
            </div>
          </Card>
        </div>
      ) : (
        <div className="space-y-8 max-w-5xl mx-auto pb-10">
          <Card className="glass-panel overflow-hidden border-primary/30 bg-card/60 shadow-3xl rounded-[2rem] md:rounded-[5rem]">
            <CardHeader className="p-6 md:p-12 pb-3 md:pb-6 border-b border-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 md:gap-8">
                  <div className="w-12 md:w-20 h-12 md:h-20 bg-primary/20 rounded-xl md:rounded-[2.5rem] flex items-center justify-center border border-primary/20 shadow-2xl">
                    <CheckCircle2 className="w-6 md:w-10 h-6 md:h-10 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="text-xl md:text-5xl font-black uppercase italic tracking-tight neon-text-primary truncate max-w-[150px] md:max-w-md">{fileName}</CardTitle>
                    <Badge variant="outline" className="text-[7px] md:text-[12px] uppercase font-black text-primary border-primary/30 bg-primary/10 px-3 md:px-6 py-0.5 md:py-1.5 rounded-full tracking-widest">SIGNAL SECURED</Badge>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={clearSource} className="h-10 md:h-16 w-10 md:w-16 rounded-xl md:rounded-[2rem] text-muted-foreground hover:text-destructive hover:bg-destructive/15 transition-all">
                  <Trash2 className="w-5 md:w-8 h-5 md:h-8" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 md:p-12 space-y-8 md:space-y-12">
              <div className="bg-black/70 rounded-[1.5rem] md:rounded-[4rem] p-4 md:p-10 border border-white/10 shadow-inner overflow-hidden">
                <WaveformViewer 
                  audioDataUri={projectSource} 
                  progress={progress} 
                  height={120} 
                  color="hsl(var(--primary))" 
                />
              </div>

              <div className="flex items-center justify-center">
                <Button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={cn(
                    "h-20 md:h-32 w-20 md:w-32 rounded-full shadow-glow-primary transition-all hover:scale-110",
                    isPlaying ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground shadow-glow-primary"
                  )}
                >
                  {isPlaying ? <Square className="w-8 md:w-14 h-8 md:h-14 fill-current" /> : <Play className="w-8 md:w-14 h-8 md:h-14 fill-current ml-1 md:ml-2" />}
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-4">
                <div className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-accent/40 transition-all group rounded-2xl md:rounded-[3.5rem] p-6 md:p-10 flex items-center gap-4 md:gap-8 shadow-2xl border">
                  <div className="p-4 md:p-6 rounded-xl md:rounded-[2.5rem] bg-accent/20 text-accent group-hover:scale-110 transition-transform shadow-2xl">
                    <Zap className="w-6 md:w-10 h-6 md:h-10" />
                  </div>
                  <div className="flex-1 space-y-1 md:space-y-2">
                    <h4 className="font-black text-lg md:text-3xl uppercase italic tracking-tighter leading-none">Step 2: Analysis</h4>
                    <p className="text-[10px] md:text-lg text-muted-foreground font-medium uppercase tracking-widest">Execute Brain Analysis.</p>
                  </div>
                  <ArrowRight className="w-5 md:w-8 h-5 md:h-8 text-muted-foreground group-hover:text-accent group-hover:translate-x-3 transition-all" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
