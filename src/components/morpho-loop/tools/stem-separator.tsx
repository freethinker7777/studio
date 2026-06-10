
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Music, Mic2, Save, Upload, Sparkles, AudioWaveform, Layers, Disc } from "lucide-react";
import { isolateStems } from "@/ai/flows/isolate-vocal-stem";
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
    setProgress(15);
    try {
      const interval = setInterval(() => setProgress(p => Math.min(p + 3, 92)), 800);
      const result = await isolateStems({ audioDataUri: originalUri });
      clearInterval(interval);
      setProgress(100);
      setStems(result);
      toast({ title: "Separation Complete", description: `BPM: ${result.bpm} | Key: ${result.key}` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Process Failed", description: err.message });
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
        bpm: stems?.bpm,
        key: stems?.key,
        createdAt: serverTimestamp(),
      });
      toast({ title: "Saved", description: `${type} stem added to library.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Save Failed", description: err.message });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="glass-panel border-primary/20 bg-gradient-to-br from-card/80 to-primary/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-2xl font-headline flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                AI Audio Separation
              </CardTitle>
              <CardDescription className="text-sm">Separate any song into Vocals, Drums, Bass, and more.</CardDescription>
            </div>
            <div className="h-12 w-12 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/20 shadow-lg">
              <AudioWaveform className="w-6 h-6 text-primary" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {!originalUri ? (
            <div className="group relative h-48 border-2 border-dashed border-white/10 rounded-2xl bg-white/5 flex flex-col items-center justify-center gap-4 transition-all hover:bg-white/10 hover:border-primary/40">
              <Upload className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
              <div className="text-center">
                <p className="font-bold text-lg">Select an Audio File</p>
                <p className="text-xs text-muted-foreground">WAV, MP3, M4A up to 50MB</p>
              </div>
              <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="p-4 bg-black/40 rounded-2xl border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-muted-foreground uppercase">{fileName}</span>
                  <Button variant="ghost" size="sm" onClick={() => {setOriginalUri(null); setStems(null);}} className="text-xs">Change</Button>
                </div>
                <WaveformViewer audioDataUri={originalUri} color="hsl(var(--muted-foreground))" height={60} />
              </div>

              {isProcessing && (
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-primary">
                    <span>Neural Separation in progress...</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-1.5 bg-white/5" />
                </div>
              )}

              {!stems && !isProcessing && (
                <Button onClick={processStems} className="w-full h-14 text-lg font-bold bg-primary text-primary-foreground hover:scale-[1.02] transition-transform shadow-[0_0_30px_rgba(140,102,255,0.3)]">
                  Submit to AI Cloud
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {stems && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-6">
          {[
            { id: 'vocals', label: 'Vocals', icon: Mic2, color: 'primary', data: stems.vocals },
            { id: 'drums', label: 'Drums', icon: Disc, color: 'accent', data: stems.drums },
            { id: 'bass', label: 'Bass', icon: Layers, color: 'foreground', data: stems.bass },
            { id: 'other', label: 'Other', icon: Music, color: 'muted-foreground', data: stems.other },
          ].map((stem) => (
            <Card key={stem.id} className="glass-panel border-white/5 hover:border-white/20 transition-all group">
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between mb-2">
                  <div className={cn("p-2 rounded-lg bg-white/5", `text-${stem.color}`)}>
                    <stem.icon className="w-4 h-4" />
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => saveStem(stem.id, stem.data)}>
                    <Save className="w-4 h-4" />
                  </Button>
                </div>
                <CardTitle className="text-xs font-bold uppercase tracking-widest">{stem.label}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <WaveformViewer audioDataUri={stem.data} height={30} color={`hsl(var(--${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : 'accent')}))`} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
