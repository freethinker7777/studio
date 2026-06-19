"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { 
  Music, 
  Mic2, 
  Save, 
  Upload, 
  Sparkles, 
  Layers, 
  Disc, 
  CheckCircle2, 
  Waves, 
  Activity,
  Zap,
  Layout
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
    setProgress(10);
    try {
      const interval = setInterval(() => setProgress(p => Math.min(p + 3, 98)), 500);
      const result = await isolateStems({ audioDataUri: originalUri });
      clearInterval(interval);
      setProgress(100);
      setStems(result);
      toast({ title: "Neural Isolation Complete", description: "Successfully separated project into 4 high-fidelity stems." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Isolation Failure", description: "The neural engine was unable to architect unique stems." });
    } finally {
      setIsProcessing(false);
    }
  };

  const saveStem = async (type: string, data: string) => {
    if (!user || !db) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `${fileName} (${type})`,
        userId: user.uid,
        audioData: data,
        type: type === 'vocals' ? 'vocal' : 'instrumental',
        category: type,
        bpm: stems?.analysis?.bpm,
        key: stems?.analysis?.key,
        createdAt: serverTimestamp(),
      });
      toast({ title: "Stem Saved", description: `${type.toUpperCase()} stem committed to Cloud DNA library.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Write Error", description: "Could not sync stem to cloud library." });
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.02] rounded-[2.5rem] overflow-hidden shadow-2xl">
      <CardHeader className="p-10 pb-6 border-b border-white/5">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-3xl font-headline font-black flex items-center gap-4 uppercase tracking-tighter">
              <Layers className="w-8 h-8 text-primary neon-pulse" />
              Neural Stem Lab
            </CardTitle>
            <CardDescription className="text-muted-foreground font-medium">
              High-fidelity instrument separation using professional neural architectures.
            </CardDescription>
          </div>
          {stems && (
            <div className="flex items-center gap-6 bg-primary/5 px-6 py-3 rounded-2xl border border-primary/20 animate-pulse">
               <div className="text-right">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{stems.analysis.bpm} BPM</p>
                  <p className="text-xs font-black text-foreground">{stems.analysis.key}</p>
               </div>
               <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-10 space-y-10">
        {!originalUri ? (
          <div className="group relative h-64 border-2 border-dashed border-white/10 rounded-[2.5rem] bg-white/[0.01] flex flex-col items-center justify-center gap-5 transition-all hover:bg-white/[0.04] hover:border-primary/50 cursor-pointer">
            <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all">
              <Upload className="w-8 h-8 text-muted-foreground group-hover:text-primary" />
            </div>
            <div className="text-center px-8">
              <p className="text-lg font-bold">Import Audio DNA to Isolate</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm">WAV/MP3/M4A. Stems will be extracted with lossless neural logic.</p>
            </div>
            <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
          </div>
        ) : (
          <div className="space-y-10">
            <div className="p-8 bg-black/40 rounded-[2rem] border border-white/5 space-y-8 shadow-inner">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                      <Music className="w-5 h-5 text-muted-foreground" />
                   </div>
                   <span className="text-sm font-black text-foreground uppercase tracking-[0.2em]">{fileName}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => {setOriginalUri(null); setStems(null);}} className="text-[10px] font-bold tracking-widest uppercase hover:bg-white/5 text-muted-foreground">REPLACE SOURCE</Button>
              </div>
              <WaveformViewer audioDataUri={originalUri} color="hsl(var(--muted-foreground))" height={100} />
            </div>

            {isProcessing && (
              <div className="space-y-4 px-4">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-[0.3em] text-primary">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-3 h-3 animate-spin" />
                    EXTRACTING LOSSLESS NEURAL STEMS...
                  </span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2 bg-white/5" />
              </div>
            )}

            {!stems && !isProcessing && (
              <Button 
                onClick={processStems} 
                className="w-full h-20 text-xl font-black bg-primary text-primary-foreground hover:scale-[1.01] transition-all shadow-[0_0_50px_rgba(168,85,247,0.3)] rounded-2xl gap-3"
              >
                <Zap className="w-6 h-6 fill-current" />
                EXECUTE NEURAL SEPARATION
              </Button>
            )}

            {stems && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                {[
                  { id: 'vocals', label: 'Vocals', icon: Mic2, color: 'primary', data: stems.vocals },
                  { id: 'drums', label: 'Drums', icon: Disc, color: 'accent', data: stems.drums },
                  { id: 'bass', label: 'Bass', icon: Activity, color: 'foreground', data: stems.bass },
                  { id: 'other', label: 'Music', icon: Music, color: 'muted-foreground', data: stems.other },
                ].map((stem) => (
                  <Card key={stem.id} className="bg-white/5 border-white/5 hover:border-white/20 transition-all group rounded-3xl overflow-hidden shadow-lg hover:-translate-y-1">
                    <CardHeader className="p-6 pb-2">
                      <div className="flex items-center justify-between mb-4">
                        <div className={cn("p-3 rounded-xl bg-black/40", `text-${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : 'accent')}`)}>
                          <stem.icon className="w-5 h-5" />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-10 w-10 hover:bg-white/10 rounded-full text-muted-foreground hover:text-foreground"
                          onClick={() => saveStem(stem.id, stem.data)}
                        >
                          <Save className="w-5 h-5" />
                        </Button>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{stem.label}</span>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <WaveformViewer 
                        audioDataUri={stem.data} 
                        height={40} 
                        color={`hsl(var(--${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : 'accent')}))`} 
                      />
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