"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Music, 
  Mic2, 
  Save, 
  Upload, 
  Layers, 
  Disc, 
  Activity,
  Zap,
  RefreshCcw,
  Trash2,
  Waves
} from "lucide-react";
import { isolateStems } from "@/ai/flows/isolate-stems";
import { WaveformViewer } from "../audio/waveform-viewer";
import { useAuth, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { cn } from "@/lib/utils";

export function StemSeparator() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stems, setStems] = useState<any>(null);
  const [originalUri, setOriginalUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFileName(selectedFile.name.split('.')[0]);
      const reader = new FileReader();
      reader.onload = (e) => setOriginalUri(e.target?.result as string);
      reader.readAsDataURL(selectedFile);
    }
  };

  const processStems = async () => {
    if (!originalUri) return;
    setIsProcessing(true);
    setProgress(5);
    try {
      const interval = setInterval(() => setProgress(p => {
        if (p >= 95) return p;
        return p + Math.random() * 6;
      }), 400);
      
      const result = await isolateStems({ audioDataUri: originalUri });
      
      clearInterval(interval);
      setProgress(100);
      setStems(result);
      
      toast({ 
        title: "Isolation Complete", 
        description: "Track deconstructed into professional studio stems." 
      });
    } catch (err: any) {
      toast({ 
        variant: "destructive", 
        title: "Isolation Failed", 
        description: "The spectral engine encountered a bottleneck." 
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const saveStem = async (type: string, data: string) => {
    if (!user || !db) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `${fileName} (${type.toUpperCase()})`,
        userId: user.uid,
        audioData: data,
        type: type === 'vocals' ? 'vocal' : 'instrumental',
        category: type,
        bpm: stems?.analysis?.bpm || 120,
        key: stems?.analysis?.key || "C Major",
        createdAt: serverTimestamp(),
      });
      toast({ title: "Stem Exported", description: `${type.toUpperCase()} committed to Cloud Library.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Write Error", description: "Failed to sync stem to cloud." });
    }
  };

  return (
    <Card className="glass-panel border-white/10 bg-white/[0.01] rounded-[4rem] overflow-hidden shadow-2xl">
      <CardHeader className="p-20 pb-12 bg-gradient-to-b from-white/[0.04] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-5 mb-2">
               <Layers className="w-12 h-12 text-primary neon-pulse" />
               <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[11px] font-black tracking-[0.4em] px-8 py-3 rounded-full uppercase">Neural Isolation Suite</Badge>
            </div>
            <CardTitle className="text-6xl font-headline font-black tracking-tighter uppercase italic">Stem Separator</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-xl max-w-xl">
              Professional-grade neural deconstruction for de-mixing masters into studio-isolated stems.
            </CardDescription>
          </div>
          
          <div className="flex items-center gap-8">
             {stems && (
               <div className="flex gap-8 p-8 rounded-[3rem] bg-black/60 border border-white/10 shadow-3xl backdrop-blur-3xl animate-in zoom-in-95 duration-700">
                  <div className="text-right flex flex-col justify-center">
                     <p className="text-[12px] font-black text-primary uppercase tracking-[0.3em] mb-1">{stems.analysis.bpm} BPM</p>
                     <p className="text-3xl font-black tracking-tighter uppercase italic neon-text-primary">{stems.analysis.key}</p>
                  </div>
                  <div className="w-px h-16 bg-white/20" />
                  <div className="flex flex-col justify-center">
                     <span className="text-[12px] font-black text-accent uppercase tracking-[0.3em]">{stems.analysis.genre}</span>
                     <span className="text-[12px] font-bold text-muted-foreground uppercase opacity-80 tracking-[0.2em]">{stems.analysis.mood}</span>
                  </div>
               </div>
             )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-20 pt-0 space-y-20">
        {!originalUri ? (
          <div className="group relative h-[500px] border-2 border-dashed border-white/10 rounded-[5rem] bg-white/[0.01] flex flex-col items-center justify-center gap-10 transition-all hover:bg-white/[0.03] hover:border-primary/50 cursor-pointer overflow-hidden shadow-inner spectrum-grid">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="w-32 h-32 rounded-[3.5rem] bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-700 shadow-3xl relative z-10 border border-white/10 group-hover:border-primary/40">
              <Upload className="w-16 h-16 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="text-center px-20 relative z-10">
              <p className="text-4xl font-black uppercase tracking-tighter italic group-hover:neon-text-primary transition-all">Import Master Source</p>
              <p className="text-lg text-muted-foreground mt-6 max-w-sm leading-relaxed font-medium">
                High-fidelity de-mixing up to 24-bit/96kHz. Optimal for vocal and instrumental isolation.
              </p>
            </div>
            <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer z-20" onChange={handleFileChange} />
          </div>
        ) : (
          <div className="space-y-20">
            <div className="p-16 bg-black/60 rounded-[5rem] border border-white/10 space-y-12 shadow-3xl relative overflow-hidden">
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-8">
                   <div className="w-24 h-24 rounded-[3rem] bg-white/5 flex items-center justify-center border border-white/10 shadow-3xl">
                      <Music className="w-12 h-12 text-primary" />
                   </div>
                   <div className="space-y-2">
                      <h4 className="text-4xl font-black text-foreground uppercase italic tracking-wide">{fileName}</h4>
                      <div className="flex gap-4">
                        <Badge variant="secondary" className="text-[11px] font-black px-4 py-1.5 bg-white/5 tracking-[0.2em] uppercase rounded-full">24-BIT Lossless</Badge>
                        <Badge variant="secondary" className="text-[11px] font-black px-4 py-1.5 bg-white/5 tracking-[0.2em] uppercase rounded-full">Master Source</Badge>
                      </div>
                   </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => {setOriginalUri(null); setStems(null);}} className="h-16 px-10 rounded-[2rem] text-[12px] font-black tracking-[0.2em] uppercase hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all">
                  <Trash2 className="w-6 h-6 mr-4" /> Discard
                </Button>
              </div>
              
              <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/5 bg-black/40 p-4 shadow-inner">
                <WaveformViewer audioDataUri={originalUri} color="hsl(var(--muted-foreground) / 0.5)" height={220} />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-transparent opacity-40 pointer-events-none" />
            </div>

            {isProcessing ? (
              <div className="space-y-10 px-16 py-20 bg-white/[0.02] rounded-[5rem] border border-white/10 animate-float shadow-3xl">
                <div className="flex justify-between items-center text-[14px] font-black uppercase tracking-[0.5em] text-primary">
                  <span className="flex items-center gap-6">
                    <RefreshCcw className="w-6 h-6 animate-spin" />
                    Neural Deconstruction Active...
                  </span>
                  <span className="font-mono text-2xl neon-text-primary">{Math.floor(progress)}%</span>
                </div>
                <Progress value={progress} className="h-6 bg-white/5 rounded-full overflow-hidden shadow-inner" />
                <p className="text-center text-[12px] text-muted-foreground uppercase tracking-[0.4em] font-black opacity-60">Separating Spectral Harmonics & Percussive DNA</p>
              </div>
            ) : !stems ? (
              <div className="flex justify-center">
                <Button 
                  onClick={processStems} 
                  className="w-full max-w-4xl h-32 text-4xl font-black bg-primary text-primary-foreground hover:scale-[1.02] transition-all shadow-[0_30px_100px_rgba(168,85,247,0.5)] rounded-[3rem] gap-8 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1200" />
                  <Zap className="w-12 h-12 fill-current group-hover:animate-bounce" />
                  Execute Isolation
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 animate-in fade-in slide-in-from-bottom-24 duration-1000">
                {[
                  { id: 'vocals', label: 'Vocals', icon: Mic2, color: 'primary', data: stems.vocals },
                  { id: 'drums', label: 'Drums', icon: Disc, color: 'accent', data: stems.drums },
                  { id: 'bass', label: 'Bass', icon: Activity, color: 'foreground', data: stems.bass },
                  { id: 'other', label: 'Other', icon: Music, color: 'muted-foreground', data: stems.other },
                ].map((stem) => (
                  <Card key={stem.id} className="bg-white/5 border-white/10 hover:border-white/30 transition-all group rounded-[4rem] overflow-hidden shadow-3xl hover:-translate-y-6">
                    <CardHeader className="p-12 pb-8">
                      <div className="flex items-center justify-between mb-10">
                        <div className={cn(
                          "p-8 rounded-[2rem] bg-black/60 shadow-3xl border border-white/5", 
                          `text-${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : (stem.color === 'accent' ? 'accent' : 'muted-foreground'))}`
                        )}>
                          <stem.icon className="w-12 h-12" />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-16 w-16 hover:bg-white/10 rounded-full text-muted-foreground hover:text-foreground transition-all"
                          onClick={() => saveStem(stem.id, stem.data)}
                        >
                          <Save className="w-8 h-8" />
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground">{stem.label}</span>
                        <div className="flex items-center gap-4">
                           <div className="w-2.5 h-2.5 rounded-full bg-accent neon-pulse-accent" />
                           <span className="text-[11px] font-black uppercase tracking-tighter text-foreground">Spectral Active</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-12 pt-0">
                      <div className="rounded-[2.5rem] overflow-hidden bg-black/60 border border-white/5 p-2 shadow-inner">
                        <WaveformViewer 
                          audioDataUri={stem.data} 
                          height={100} 
                          color={`hsl(var(--${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : (stem.color === 'accent' ? 'accent' : 'muted-foreground'))}))`} 
                        />
                      </div>
                      <div className="mt-8 flex justify-between items-center px-4">
                         <span className="text-[11px] font-mono text-muted-foreground uppercase opacity-40 font-bold tracking-widest">Hi-Fi Isolated</span>
                         <Waves className="w-5 h-5 text-muted-foreground opacity-40" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}