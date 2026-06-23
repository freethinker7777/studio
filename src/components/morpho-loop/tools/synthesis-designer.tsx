"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { 
  Zap, 
  Cpu, 
  Save, 
  Sparkles, 
  Wand2, 
  Brain, 
  Fingerprint, 
  Upload, 
  Music, 
  Trash2,
  Activity
} from "lucide-react";
import { neuralSoundDesigner } from "@/ai/flows/neural-sound-designer";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SynthesisDesigner() {
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [patch, setPatch] = useState<any>(null);
  const [referenceUri, setReferenceUri] = useState<string | null>(null);
  const [refFileName, setRefFileName] = useState("");
  
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setRefFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => setReferenceUri(e.target?.result as string);
      reader.readAsDataURL(file);
      toast({ title: "Seed Audio Added", description: "Reference DNA loaded for the Alchemist." });
    }
  };

  const designSound = async () => {
    if (!prompt) return;
    setIsProcessing(true);
    try {
      const result = await neuralSoundDesigner({ 
        prompt, 
        engineType: '3xOSC (Subtractive)',
        referenceAudioDataUri: referenceUri || undefined
      });
      setPatch(result);
      toast({ title: "Alchemy Success!", description: `"${result.patchName}" has been created.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Alchemy Failed", description: "The AI is having trouble imagining that sound." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-white/15 bg-white/[0.01] rounded-[4.5rem] md:rounded-[5.5rem] overflow-hidden shadow-[0_80px_180px_rgba(0,0,0,0.9)] transition-all duration-700 hover:border-accent/40">
      <CardHeader className="p-8 md:p-24 pb-12 md:pb-16 bg-gradient-to-b from-white/[0.06] to-transparent">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-6 md:gap-8 mb-2">
               <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-accent neon-pulse-accent" />
               <Badge variant="outline" className="bg-accent/15 text-accent border-accent/25 text-[10px] md:text-[12px] font-black tracking-[0.4em] md:tracking-[0.6em] px-6 md:px-12 py-3 md:py-5 rounded-full uppercase">Instrument Alchemist</Badge>
            </div>
            <CardTitle className="text-5xl md:text-7xl font-headline font-black tracking-tighter uppercase italic">Create New Sound</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-lg md:text-2xl max-w-2xl leading-relaxed">
              Describe a sound you imagine. You can also upload a reference audio "seed" to guide the AI's alchemy.
            </CardDescription>
          </div>
          
          <div className="hidden lg:flex w-32 h-32 rounded-[4rem] bg-accent/10 items-center justify-center text-accent border border-accent/20 shadow-3xl animate-float">
             <Brain className="w-16 h-16" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8 md:p-24 pt-0 space-y-16 md:space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Reference Audio Upload */}
          <div className="space-y-6">
            <div className="flex items-center gap-6 ml-4 md:ml-8">
               <Music className="w-6 h-6 text-accent" />
               <span className="text-[11px] md:text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Reference Sound (Optional)</span>
            </div>
            {!referenceUri ? (
              <div className="group relative h-48 md:h-64 border-2 border-dashed border-white/15 rounded-[3.5rem] bg-white/[0.02] flex flex-col items-center justify-center gap-6 transition-all duration-500 hover:bg-white/[0.04] hover:border-accent/50 cursor-pointer overflow-hidden spectrum-grid">
                <Upload className="w-10 h-10 text-muted-foreground group-hover:text-accent transition-colors" />
                <p className="text-sm font-black uppercase tracking-widest text-muted-foreground">Upload Seed DNA</p>
                <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer z-20" onChange={handleFileChange} />
              </div>
            ) : (
              <div className="p-8 bg-accent/5 border border-accent/25 rounded-[3.5rem] flex items-center justify-between group animate-in zoom-in-95">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                    <Activity className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-black uppercase text-accent tracking-widest">Seed Loaded</span>
                    <span className="text-lg font-black text-foreground truncate max-w-[150px]">{refFileName}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setReferenceUri(null)} className="h-12 w-12 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/15">
                  <Trash2 className="w-6 h-6" />
                </Button>
              </div>
            )}
          </div>

          {/* Prompt Input */}
          <div className="space-y-6">
            <div className="flex items-center gap-6 ml-4 md:ml-8">
               <Fingerprint className="w-6 h-6 text-accent" />
               <span className="text-[11px] md:text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Describe your instrument</span>
            </div>
            <textarea 
              placeholder="e.g. A haunting cinematic cello with deep space-echo reverb..." 
              value={prompt} 
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-white/5 border border-white/15 text-xl md:text-3xl h-48 md:h-64 rounded-[3.5rem] focus:ring-accent/50 transition-all font-medium px-8 md:px-12 py-8 md:py-10 shadow-inner outline-none placeholder:text-muted-foreground/30 resize-none"
            />
          </div>
        </div>

        <Button 
          onClick={designSound} 
          disabled={isProcessing || !prompt} 
          className="w-full h-28 md:h-36 bg-accent text-accent-foreground font-black text-3xl md:text-5xl rounded-[3rem] md:rounded-[4rem] shadow-[0_50px_150px_rgba(6,182,212,0.5)] hover:scale-[1.02] transition-all gap-8 md:gap-10 group relative overflow-hidden"
        >
          {isProcessing ? (
            <div className="flex items-center gap-6">
              <Sparkles className="w-10 h-10 md:w-14 md:h-14 animate-spin" />
              <span>Alchemist is thinking...</span>
            </div>
          ) : (
            <div className="flex items-center gap-6">
              <Wand2 className="w-10 h-10 md:w-14 md:h-14" />
              <span>Perform Alchemy</span>
            </div>
          )}
        </Button>

        {patch && (
          <div className="p-8 md:p-16 bg-white/5 rounded-[4rem] md:rounded-[5rem] border border-accent/30 space-y-10 md:space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="flex justify-between items-center">
              <span className="text-3xl md:text-4xl font-black uppercase italic text-accent neon-text-accent">{patch.patchName}</span>
              <div className="w-4 h-4 rounded-full bg-accent neon-pulse-accent" />
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-medium italic">"{patch.description}"</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              <div className="p-8 md:p-10 bg-black/40 rounded-[2.5rem] md:rounded-[3.5rem] border border-white/5 space-y-4">
                <span className="text-[10px] md:text-[12px] font-black text-muted-foreground uppercase block tracking-[0.3em]">AI Synthesis Reasoning</span>
                <p className="text-lg md:text-xl font-mono text-foreground leading-relaxed">{patch.designReasoning}</p>
              </div>
              <div className="p-8 md:p-10 bg-black/40 rounded-[2.5rem] md:rounded-[3.5rem] border border-white/5 space-y-6">
                <span className="text-[10px] md:text-[12px] font-black text-muted-foreground uppercase block tracking-[0.3em]">Signal Configuration</span>
                <div className="space-y-3">
                  {patch.parameters.oscillatorConfig.map((osc: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-3">
                      <Zap className="w-4 h-4 text-accent" />
                      <span className="text-sm md:text-md font-mono text-muted-foreground">{osc}</span>
                    </div>
                  ))}
                </div>
                <div className="h-px bg-white/10 w-full" />
                <div className="flex justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Filter Type</span>
                  <span className="text-sm font-mono text-accent">{patch.parameters.filterSettings.type}</span>
                </div>
              </div>
            </div>
            
            <Button className="w-full h-20 md:h-24 text-xl md:text-2xl font-black uppercase bg-white/5 hover:bg-white/10 border border-white/15 rounded-[2.5rem] md:rounded-[3rem] shadow-xl group">
              <Save className="w-8 h-8 mr-6 group-hover:scale-125 transition-transform" />
              Add to DAW Rack
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
