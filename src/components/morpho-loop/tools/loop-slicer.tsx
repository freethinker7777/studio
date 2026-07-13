
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { Scissors, Zap, Upload, Save, AudioWaveform } from "lucide-react";
import { intelligentLoopSlicer } from "@/ai/flows/intelligent-loop-slicer";
import { WaveformViewer } from "../audio/waveform-viewer";
import { useUser, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export function LoopSlicer() {
  const [originalUri, setOriginalUri] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [sensitivity, setSensitivity] = useState(0.5);
  const [analysis, setAnalysis] = useState<any>(null);
  
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setOriginalUri(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const processSlicing = async () => {
    if (!originalUri) return;
    setIsProcessing(true);
    try {
      const result = await intelligentLoopSlicer({ 
        audioDataUri: originalUri,
        sliceSensitivity: sensitivity,
        mode: 'BeatSlicer'
      });
      setAnalysis(result);
      toast({ title: "Slicing Complete", description: `Detected ${result.slices.length} rhythmic transients.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Slicing Failed", description: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel overflow-hidden border-primary/20">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Scissors className="w-5 h-5 text-primary" />
          Intelligent BeatSlicer
        </CardTitle>
        <CardDescription>AI-powered transient detection with 'Cut itself' hardware logic.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!originalUri ? (
          <div className="p-8 border-2 border-dashed border-white/10 rounded-xl bg-white/5 flex flex-col items-center gap-2 cursor-pointer relative hover:bg-white/10 transition-colors">
            <Upload className="w-8 h-8 text-muted-foreground" />
            <span className="text-xs font-bold uppercase">Upload Loop</span>
            <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
          </div>
        ) : (
          <div className="space-y-4">
            <WaveformViewer audioDataUri={originalUri} height={50} />
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase">
                <span>Sensitivity</span>
                <span className="text-primary">{(sensitivity * 100).toFixed(0)}%</span>
              </div>
              <Slider value={[sensitivity * 100]} onValueChange={(val) => setSensitivity(val[0] / 100)} max={100} />
            </div>
            <Button onClick={processSlicing} disabled={isProcessing} className="w-full bg-primary text-primary-foreground font-bold">
              {isProcessing ? "Analyzing Transients..." : "Extract Slices"}
            </Button>
            {analysis && (
              <div className="p-3 bg-white/5 rounded border border-white/10 animate-in fade-in slide-in-from-top-2">
                <p className="text-[10px] font-mono text-muted-foreground leading-tight">{analysis.rhythmicAnalysis}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {analysis.slices.map((s: any, i: number) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-primary/20 text-primary text-[8px] font-bold uppercase">{s.label}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
