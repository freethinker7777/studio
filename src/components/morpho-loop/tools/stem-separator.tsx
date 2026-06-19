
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
  Sparkles, 
  Layers, 
  Disc, 
  Activity,
  Zap,
  RefreshCcw,
  Volume2,
  Trash2,
  Settings2,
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
        return p + Math.random() * 8;
      }), 400);
      
      const result = await isolateStems({ audioDataUri: originalUri });
      
      clearInterval(interval);
      setProgress(100);
      setStems(result);
      
      toast({ 
        title: "Neural Isolation Complete", 
        description: "Successfully deconstructed track into 4 high-fidelity stems." 
      });
    } catch (err: any) {
      toast({ 
        variant: "destructive", 
        title: "Isolation Failure", 
        description: "Neural engine encountered a spectral bottleneck." 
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
      toast({ title: "Stem Committed", description: `${type.toUpperCase()} synced to Cloud Library.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Write Error", description: "Cloud sync failed." });
    }
  };

  return (
    <Card className="glass-panel border-white/10 bg-white/[0.01] rounded-[3.5rem] overflow-hidden shadow-[0_0_120px_rgba(0,0,0,0.7)]">
      <CardHeader className="p-16 pb-10 bg-gradient-to-b from-white/[0.05] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-4 mb-2">
               <Layers className="w-10 h-10 text-primary neon-pulse" />
               <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[11px] font-black tracking-[0.3em] px-6 py-2.5 rounded-full uppercase">Neural Isolation Core</Badge>
            </div>
            <CardTitle className="text-5xl font-headline font-black tracking-tighter uppercase italic">Stem Lab</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-lg max-w-xl">
              Deconstruct any audio into studio-grade isolated instruments using advanced spectral neural networks.
            </CardDescription>
          </div>
          
          <div className="flex items-center gap-6">
             {stems && (
               <div className="flex gap-6 p-6 rounded-[2.5rem] bg-black/50 border border-white/10 shadow-2xl backdrop-blur-xl">
                  <div className="text-right flex flex-col justify-center">
                     <p className="text-[11px] font-black text-primary uppercase tracking-[0.2em] mb-1">{stems.analysis.bpm} BPM</p>
                     <p className="text-2xl font-black tracking-tighter uppercase">{stems.analysis.key}</p>
                  </div>
                  <div className="w-px h-12 bg-white/20" />
                  <div className="flex flex-col justify-center">
                     <span className="text-[11px] font-black text-accent uppercase tracking-[0.2em]">{stems.analysis.genre}</span>
                     <span className="text-[11px] font-bold text-muted-foreground uppercase opacity-70 tracking-widest">{stems.analysis.mood}</span>
                  </div>
               </div>
             )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-16 pt-0 space-y-16">
        {!originalUri ? (
          <div className="group relative h-[450px] border-2 border-dashed border-white/10 rounded-[4rem] bg-white/[0.01] flex flex-col items-center justify-center gap-8 transition-all hover:bg-white/[0.03] hover:border-primary/50 cursor-pointer overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="w-28 h-28 rounded-[2.5rem] bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-500 shadow-2xl relative z-10">
              <Upload className="w-14 h-14 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="text-center px-16 relative z-10">
              <p className="text-3xl font-black uppercase tracking-tighter italic">Import Master DNA</p>
              <p className="text-base text-muted-foreground mt-4 max-w-sm leading-relaxed font-medium">
                Lossless neural isolation up to 24-bit/96kHz quality. Support for WAV, MP3, AIFF.
              </p>
            </div>
            <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer z-20" onChange={handleFileChange} />
          </div>
        ) : (
          <div className="space-y-16">
            <div className="p-12 bg-black/50 rounded-[4rem] border border-white/10 space-y-10 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-6">
                   <div className="w-20 h-20 rounded-[2rem] bg-white/5 flex items-center justify-center border border-white/10 shadow-xl">
                      <Music className="w-10 h-10 text-primary" />
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-3xl font-black text-foreground uppercase italic tracking-wide">{fileName}</h4>
                      <div className="flex gap-3">
                        <Badge variant="secondary" className="text-[10px] font-black px-3 py-1 bg-white/5 tracking-widest uppercase">24-BIT Lossless</Badge>
                        <Badge variant="secondary" className="text-[10px] font-black px-3 py-1 bg-white/5 tracking-widest uppercase">HD PCM</Badge>
                      </div>
                   </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => {setOriginalUri(null); setStems(null);}} className="h-14 px-8 rounded-2xl text-[11px] font-black tracking-[0.2em] uppercase hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all">
                  <Trash2 className="w-5 h-5 mr-3" /> Discard Source
                </Button>
              </div>
              
              <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 bg-black/20 p-2">
                <WaveformViewer audioDataUri={originalUri} color="hsl(var(--muted-foreground))" height={180} />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>

            {isProcessing ? (
              <div className="space-y-8 px-12 py-16 bg-white/[0.02] rounded-[4rem] border border-white/10 animate-pulse-slow shadow-inner">
                <div className="flex justify-between items-center text-[12px] font-black uppercase tracking-[0.5em] text-primary">
                  <span className="flex items-center gap-5">
                    <RefreshCcw className="w-5 h-5 animate-spin" />
                    Neural Deconstruction Active...
                  </span>
                  <span className="font-mono text-lg">{Math.floor(progress)}%</span>
                </div>
                <Progress value={progress} className="h-5 bg-white/5 rounded-full overflow-hidden shadow-2xl" />
                <p className="text-center text-[11px] text-muted-foreground uppercase tracking-[0.4em] font-black opacity-60">Isolating Spectral Harmonics & Rhythmic DNA</p>
              </div>
            ) : !stems ? (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-3">
                  <Button 
                    onClick={processStems} 
                    className="w-full h-28 text-3xl font-black bg-primary text-primary-foreground hover:scale-[1.01] transition-all shadow-[0_25px_80px_rgba(168,85,247,0.4)] rounded-[2.5rem] gap-6 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <Zap className="w-10 h-10 fill-current group-hover:animate-bounce" />
                    Execute Neural Isolation
                  </Button>
                </div>
                <Button variant="outline" className="h-28 rounded-[2.5rem] border-white/10 gap-4 font-black uppercase text-[11px] tracking-widest hover:bg-white/5 transition-all">
                  <Settings2 className="w-6 h-6" /> Params
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 animate-in fade-in slide-in-from-bottom-16 duration-1000">
                {[
                  { id: 'vocals', label: 'Vocals', icon: Mic2, color: 'primary', data: stems.vocals },
                  { id: 'drums', label: 'Drums', icon: Disc, color: 'accent', data: stems.drums },
                  { id: 'bass', label: 'Bass', icon: Activity, color: 'foreground', data: stems.bass },
                  { id: 'other', label: 'Other', icon: Music, color: 'muted-foreground', data: stems.other },
                ].map((stem) => (
                  <Card key={stem.id} className="bg-white/5 border-white/10 hover:border-white/30 transition-all group rounded-[3rem] overflow-hidden shadow-2xl hover:-translate-y-4">
                    <CardHeader className="p-10 pb-6">
                      <div className="flex items-center justify-between mb-8">
                        <div className={cn(
                          "p-6 rounded-2xl bg-black/50 shadow-inner", 
                          `text-${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : (stem.color === 'accent' ? 'accent' : 'muted-foreground'))}`
                        )}>
                          <stem.icon className="w-10 h-10" />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-14 w-14 hover:bg-white/10 rounded-full text-muted-foreground hover:text-foreground transition-all"
                          onClick={() => saveStem(stem.id, stem.data)}
                        >
                          <Save className="w-7 h-7" />
                        </Button>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground">{stem.label} DNA</span>
                        <div className="flex items-center gap-3">
                           <div className="w-2 h-2 rounded-full bg-accent neon-pulse-accent" />
                           <span className="text-xs font-black uppercase tracking-tighter">Spectral Active</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-10 pt-0">
                      <div className="rounded-2xl overflow-hidden bg-black/50 border border-white/5 p-1">
                        <WaveformViewer 
                          audioDataUri={stem.data} 
                          height={80} 
                          color={`hsl(var(--${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : (stem.color === 'accent' ? 'accent' : 'muted-foreground'))}))`} 
                        />
                      </div>
                      <div className="mt-6 flex justify-between items-center px-2">
                         <span className="text-[10px] font-mono text-muted-foreground uppercase opacity-50 font-bold tracking-widest">Master Quality</span>
                         <Waves className="w-4 h-4 text-muted-foreground opacity-50" />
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
