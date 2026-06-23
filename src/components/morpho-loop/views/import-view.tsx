
"use client";

import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Upload, 
  Play, 
  Square, 
  Music, 
  FileAudio, 
  Sparkles, 
  Link as LinkIcon, 
  Trash2, 
  ArrowRight,
  RefreshCcw,
  Globe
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

  const handleUrlImport = async () => {
    if (!urlInput) return;
    setIsFetching(true);
    try {
      const response = await fetch(urlInput);
      if (!response.ok) throw new Error("Could not fetch the audio file.");
      
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onload = (e) => {
        setProjectSource(e.target?.result as string);
        const nameFromUrl = urlInput.split('/').pop()?.split('?')[0] || "Remote Stream";
        setFileName(nameFromUrl);
        toast({ title: "DNA Captured", description: "Audio linked from URL successfully." });
        setUrlInput("");
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      toast({ 
        variant: "destructive", 
        title: "Link Failed", 
        description: "The link might be broken or protected. Try downloading and uploading instead." 
      });
    } finally {
      setIsFetching(false);
    }
  };

  const clearSource = () => {
    setProjectSource(null);
    setFileName(null);
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-32">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <div className="w-20 h-20 rounded-[2.5rem] bg-primary/10 flex items-center justify-center mb-4 border border-primary/20 shadow-2xl animate-float">
          <FileAudio className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-6xl font-headline font-black tracking-tighter uppercase italic">Project Entry</h2>
        <p className="text-muted-foreground text-2xl font-medium max-w-2xl leading-tight">
          Upload a file or paste a link to start building your masterpiece.
        </p>
      </div>

      {!projectSource ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* File Upload Card */}
          <Card className="glass-panel border-2 border-dashed border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-primary/40 transition-all cursor-pointer relative overflow-hidden group rounded-[4rem] shadow-2xl">
            <CardContent className="h-[450px] flex flex-col items-center justify-center gap-10 p-12">
              <div className="w-28 h-28 rounded-[3.5rem] bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_20px_60px_rgba(168,85,247,0.3)] border border-primary/20">
                <Upload className="w-12 h-12 text-primary" />
              </div>
              <div className="text-center space-y-4">
                <p className="text-4xl font-black uppercase italic tracking-tighter">Upload DNA</p>
                <p className="text-lg text-muted-foreground font-medium">WAV, MP3, or M4A (Max 100MB)</p>
              </div>
              <Input 
                type="file" 
                accept="audio/*" 
                className="absolute inset-0 opacity-0 cursor-pointer z-20" 
                onChange={handleFileChange} 
              />
            </CardContent>
          </Card>

          {/* URL Link Card */}
          <Card className="glass-panel bg-white/[0.02] border border-white/10 rounded-[4rem] shadow-2xl flex flex-col justify-center p-12 space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-[2rem] bg-accent/20 flex items-center justify-center border border-accent/20">
                  <Globe className="w-8 h-8 text-accent" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground">Remote Capture</span>
                  <p className="text-3xl font-black uppercase italic tracking-tighter">Import via URL</p>
                </div>
              </div>
              <p className="text-xl text-muted-foreground font-medium leading-relaxed">
                Have a direct link to an audio file? Paste it here to stream it into the lab.
              </p>
            </div>

            <div className="space-y-6">
              <div className="relative group">
                <LinkIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground group-focus-within:text-accent transition-colors" />
                <Input 
                  placeholder="https://example.com/audio.mp3"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="h-24 pl-16 pr-8 bg-black/40 border-white/10 rounded-[2.5rem] text-xl font-medium focus:ring-accent/40 shadow-inner"
                />
              </div>
              <Button 
                onClick={handleUrlImport}
                disabled={!urlInput || isFetching}
                className="w-full h-24 bg-accent text-accent-foreground font-black text-2xl rounded-[2.5rem] shadow-glow-accent hover:scale-[1.02] transition-all gap-5"
              >
                {isFetching ? <RefreshCcw className="w-8 h-8 animate-spin" /> : <Sparkles className="w-8 h-8" />}
                {isFetching ? "CAPTURING..." : "FETCH REMOTE DNA"}
              </Button>
            </div>
          </Card>
        </div>
      ) : (
        <div className="space-y-12 max-w-5xl mx-auto">
          <Card className="glass-panel overflow-hidden border-primary/30 bg-card/60 shadow-[0_80px_160px_rgba(0,0,0,0.8)] rounded-[5rem]">
            <CardHeader className="p-12 pb-6 border-b border-white/5 bg-white/[0.03]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-8">
                  <div className="w-20 h-20 bg-primary/20 rounded-[2.5rem] flex items-center justify-center border border-primary/20 shadow-2xl">
                    <Music className="w-10 h-10 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-5xl font-black uppercase italic tracking-tight neon-text-primary">{fileName}</CardTitle>
                    <div className="flex gap-4">
                      <Badge variant="outline" className="text-[12px] uppercase font-black text-primary border-primary/30 bg-primary/10 px-6 py-1.5 rounded-full tracking-widest">Master Source</Badge>
                      <Badge variant="outline" className="text-[12px] uppercase font-black text-accent border-accent/30 bg-accent/10 px-6 py-1.5 rounded-full tracking-widest">Leveled</Badge>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={clearSource} className="h-16 w-16 rounded-[2rem] text-muted-foreground hover:text-destructive hover:bg-destructive/15 transition-all">
                  <Trash2 className="w-8 h-8" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-12 space-y-12">
              <div className="bg-black/70 rounded-[4rem] p-10 border border-white/10 shadow-inner">
                <WaveformViewer 
                  audioDataUri={projectSource} 
                  progress={progress} 
                  height={220} 
                  color="hsl(var(--primary))" 
                />
              </div>

              <div className="flex items-center justify-center gap-10">
                <Button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={cn(
                    "h-32 w-32 rounded-full shadow-[0_30px_90px_rgba(0,0,0,0.6)] transition-all hover:scale-110 relative group",
                    isPlaying ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
                  )}
                >
                  <div className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-20 pointer-events-none group-hover:block hidden" />
                  {isPlaying ? <Square className="w-14 h-14 fill-current" /> : <Play className="w-14 h-14 fill-current ml-2" />}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-accent/40 transition-all group rounded-[3.5rem] cursor-pointer overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent opacity-40" />
                  <CardContent className="p-10 flex items-center gap-8 relative z-10">
                    <div className="p-6 rounded-[2.5rem] bg-accent/20 text-accent group-hover:scale-110 transition-transform border border-accent/20 shadow-2xl">
                      <Sparkles className="w-10 h-10" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h4 className="font-black text-3xl uppercase italic tracking-tighter">To Sound Lab</h4>
                      <p className="text-lg text-muted-foreground font-medium">Start splitting or remixing this track.</p>
                    </div>
                    <ArrowRight className="w-8 h-8 text-muted-foreground group-hover:text-accent group-hover:translate-x-3 transition-all" />
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-primary/40 transition-all group rounded-[3.5rem] cursor-pointer overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-40" />
                  <CardContent className="p-10 flex items-center gap-8 relative z-10">
                    <div className="p-6 rounded-[2.5rem] bg-primary/20 text-primary group-hover:scale-110 transition-transform border border-primary/20 shadow-2xl">
                      <Music className="w-10 h-10" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h4 className="font-black text-3xl uppercase italic tracking-tighter">Live Session</h4>
                      <p className="text-lg text-muted-foreground font-medium">Record a freestyle performance now.</p>
                    </div>
                    <ArrowRight className="w-8 h-8 text-muted-foreground group-hover:text-primary group-hover:translate-x-3 transition-all" />
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
             <div className="glass-panel p-10 rounded-[3rem] border-white/10 flex flex-col gap-4 items-center text-center group hover:border-accent/40 transition-all">
                <span className="text-[12px] font-black text-muted-foreground uppercase tracking-[0.5em] mb-2">Master Quality</span>
                <span className="text-4xl font-black font-mono tracking-tighter group-hover:text-accent transition-colors">32-Bit Float</span>
             </div>
             <div className="glass-panel p-10 rounded-[3rem] border-white/10 flex flex-col gap-4 items-center text-center group hover:border-primary/40 transition-all">
                <span className="text-[12px] font-black text-muted-foreground uppercase tracking-[0.5em] mb-2">Neural BPM</span>
                <span className="text-4xl font-black font-mono tracking-tighter text-primary group-hover:neon-text-primary transition-all">124.0</span>
             </div>
             <div className="glass-panel p-10 rounded-[3rem] border-white/10 flex flex-col gap-4 items-center text-center group hover:border-accent/40 transition-all">
                <span className="text-[12px] font-black text-muted-foreground uppercase tracking-[0.5em] mb-2">Project Key</span>
                <span className="text-4xl font-black font-mono tracking-tighter text-accent group-hover:neon-text-accent transition-all">Am</span>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
