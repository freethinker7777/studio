
"use client";

import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { 
  Scissors, 
  Play, 
  Square, 
  Save, 
  Sparkles, 
  Upload, 
  Waves, 
  Zap,
  RefreshCcw,
  Timer,
  Hash,
  Trash2,
  Cpu
} from "lucide-react";
import { WaveformViewer } from "../audio/waveform-viewer";
import { intelligentLoopSlicer } from "@/ai/flows/intelligent-loop-slicer";
import { useWorkstation } from "../morpho-shell";
import { useUser, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { cn } from "@/lib/utils";

export function NeuralSampler() {
  const [sampleUri, setSampleUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [markers, setMarkers] = useState<[number, number]>([0, 1]);
  const [pitch, setPitch] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [analysis, setAnalysis] = useState<any>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<any>(null);
  
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  useEffect(() => {
    if (sampleUri) {
      if (audioRef.current) audioRef.current.pause();
      audioRef.current = new Audio(sampleUri);
      setProgress(0);
      setMarkers([0, 1]);
      setAnalysis(null);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [sampleUri]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => setSampleUri(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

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

  const handleSlice = async () => {
    if (!sampleUri) return;
    setIsProcessing(true);
    try {
      const result = await intelligentLoopSlicer({ 
        audioDataUri: sampleUri,
        sliceSensitivity: 0.5,
        mode: 'Auto-Slicer'
      });
      setAnalysis(result);
      toast({ title: "Neural Slicing Complete", description: `Detected ${result.slices.length} rhythmic chops.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Slicing Fault", description: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  const saveToLibrary = async () => {
    if (!user || !db || !sampleUri) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `Neural Chop: ${fileName}`,
        userId: user.uid,
        audioData: sampleUri,
        type: 'instrumental',
        category: 'chop',
        createdAt: serverTimestamp(),
      });
      toast({ title: "Chop Secured", description: "Sample committed to Universal Cloud Library." });
    } catch (err) {
      toast({ variant: "destructive", title: "Cloud Fault", description: "Failed to sync sample." });
    }
  };

  return (
    <Card className="glass-panel border-white/10 bg-white/[0.01] rounded-[4.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:border-accent/40">
      <CardHeader className="p-20 pb-12 bg-gradient-to-b from-white/[0.04] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div className="space-y-6">
            <div className="flex items-center gap-6 mb-2">
               <Scissors className="w-14 h-14 text-accent neon-pulse-accent" />
               <Badge variant="outline" className="bg-accent/15 text-accent border-accent/25 text-[11px] font-black tracking-[0.5em] px-10 py-4 rounded-full uppercase">Neural Sampler Lab</Badge>
            </div>
            <CardTitle className="text-7xl font-headline font-black tracking-tighter uppercase italic leading-none">DNA Sampler</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-2xl max-w-2xl leading-relaxed">
              Precision chopping and AI transient extraction. Deconstruct rhythmic loops into professional instruments.
            </CardDescription>
          </div>
          
          <div className="flex gap-4">
             {sampleUri && (
               <Button variant="ghost" size="sm" onClick={() => setSampleUri(null)} className="h-20 px-10 rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all gap-4">
                  <Trash2 className="w-6 h-6" />
                  <span className="text-xs font-black uppercase tracking-widest">Discard</span>
               </Button>
             )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-20 pt-0 space-y-20">
        {!sampleUri ? (
          <div className="group relative h-[450px] border-2 border-dashed border-white/10 rounded-[5rem] bg-white/[0.02] flex flex-col items-center justify-center gap-10 transition-all duration-700 hover:bg-white/[0.04] hover:border-accent/50 cursor-pointer overflow-hidden spectrum-grid">
            <div className="w-28 h-28 rounded-[3rem] bg-white/5 flex items-center justify-center group-hover:bg-accent/25 transition-all duration-500 shadow-3xl">
              <Upload className="w-12 h-12 text-muted-foreground group-hover:text-accent transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-4xl font-black uppercase tracking-tighter italic">Import DNA Source</p>
              <p className="text-lg text-muted-foreground mt-4 font-medium">Drag or click to load a loop for AI-powered slicing.</p>
            </div>
            <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer z-20" onChange={handleFileChange} />
          </div>
        ) : (
          <div className="space-y-16">
            {/* Visualizer & Markers */}
            <div className="relative p-12 bg-black/60 rounded-[4rem] border border-white/10 shadow-inner overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 via-transparent to-transparent opacity-40" />
               <WaveformViewer 
                  audioDataUri={sampleUri} 
                  height={220} 
                  progress={progress}
                  startMarker={markers[0]}
                  endMarker={markers[1]}
                  color="hsl(var(--accent))"
               />
               <div className="mt-8 flex items-center gap-10">
                  <Slider 
                    value={[markers[0] * 100, markers[1] * 100]} 
                    onValueChange={(v) => setMarkers([v[0] / 100, v[1] / 100])} 
                    max={100} 
                    className="flex-1"
                  />
                  <div className="flex gap-4">
                     <Badge variant="outline" className="h-10 px-6 font-mono font-bold text-accent border-accent/20 bg-accent/5">
                        S: {(markers[0] * 100).toFixed(1)}%
                     </Badge>
                     <Badge variant="outline" className="h-10 px-6 font-mono font-bold text-accent border-accent/20 bg-accent/5">
                        E: {(markers[1] * 100).toFixed(1)}%
                     </Badge>
                  </div>
               </div>
            </div>

            {/* AI Control Center */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
               <Card className="bg-black/40 border-white/5 p-10 rounded-[3rem] flex flex-col gap-8 group hover:border-accent/40 transition-all">
                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-5">
                        <Hash className="w-6 h-6 text-accent" />
                        <span className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground">Transpose</span>
                     </div>
                     <span className="text-2xl font-black text-accent neon-text-accent">{pitch > 0 ? `+${pitch}` : pitch}</span>
                  </div>
                  <Slider value={[pitch + 12]} onValueChange={(v) => setPitch(v[0] - 12)} max={24} />
               </Card>

               <Card className="bg-black/40 border-white/5 p-10 rounded-[3rem] flex flex-col gap-8 group hover:border-accent/40 transition-all">
                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-5">
                        <Timer className="w-6 h-6 text-accent" />
                        <span className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground">Speed</span>
                     </div>
                     <span className="text-2xl font-black text-accent neon-text-accent">{speed.toFixed(2)}x</span>
                  </div>
                  <Slider value={[speed * 100]} onValueChange={(v) => setSpeed(v[0] / 100)} min={50} max={200} />
               </Card>

               <div className="flex items-center justify-center gap-10">
                  <Button 
                    onClick={togglePlayback}
                    className={cn(
                      "h-32 w-32 rounded-full shadow-2xl transition-all transform hover:scale-110",
                      isPlaying ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
                    )}
                  >
                    {isPlaying ? <Square className="w-12 h-12 fill-current" /> : <Play className="w-12 h-12 fill-current ml-2" />}
                  </Button>
               </div>
            </div>

            {/* AI Chop Button */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <Button 
                 onClick={handleSlice} 
                 disabled={isProcessing}
                 className="h-28 bg-white/5 border border-white/15 text-foreground font-black text-3xl rounded-[3rem] hover:bg-white/10 transition-all gap-8 group"
               >
                 {isProcessing ? <RefreshCcw className="w-10 h-10 animate-spin" /> : <Cpu className="w-10 h-10 text-accent" />}
                 {isProcessing ? "ANALYZING..." : "NEURAL AUTO-SLICE"}
               </Button>
               <Button 
                 onClick={saveToLibrary}
                 className="h-28 bg-accent text-accent-foreground font-black text-3xl rounded-[3rem] shadow-2xl hover:scale-[1.02] transition-all gap-8"
               >
                 <Save className="w-10 h-10" />
                 SECURE CHOP
               </Button>
            </div>

            {/* Analysis Hud */}
            {analysis && (
              <div className="p-12 bg-accent/5 border border-accent/20 rounded-[4rem] animate-in fade-in slide-in-from-top-4 duration-1000">
                <div className="flex items-center gap-6 mb-8">
                   <Sparkles className="w-8 h-8 text-accent animate-pulse" />
                   <span className="text-[13px] font-black uppercase tracking-[0.5em] text-accent">Rhythmic Transient Report</span>
                </div>
                <div className="flex flex-wrap gap-4">
                  {analysis.slices.map((s: any, i: number) => (
                    <Badge key={i} variant="outline" className="px-6 py-2 bg-accent/10 border-accent/30 text-[11px] font-bold uppercase tracking-widest text-accent">
                      {s.label}
                    </Badge>
                  ))}
                </div>
                <p className="mt-10 text-xl text-muted-foreground italic font-medium">"{analysis.rhythmicAnalysis}"</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

