
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Zap, Cpu, Save, Sparkles, Wand2, Brain, Fingerprint } from "lucide-react";
import { neuralSoundDesigner } from "@/ai/flows/neural-sound-designer";
import { Badge } from "@/components/ui/badge";

export function SynthesisDesigner() {
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [patch, setPatch] = useState<any>(null);
  
  const { toast } = useToast();

  const designSound = async () => {
    if (!prompt) return;
    setIsProcessing(true);
    try {
      const result = await neuralSoundDesigner({ 
        prompt, 
        engineType: '3xOSC (Subtractive)' 
      });
      setPatch(result);
      toast({ title: "Instrument Created!", description: `"${result.patchName}" has been architected from your prompt.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Alchemy Failed", description: "The AI is having trouble imagining that sound right now." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-white/15 bg-white/[0.01] rounded-[5.5rem] overflow-hidden shadow-[0_80px_180px_rgba(0,0,0,0.9)] transition-all duration-700 hover:border-accent/40">
      <CardHeader className="p-24 pb-16 bg-gradient-to-b from-white/[0.06] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-8 mb-2">
               <Sparkles className="w-16 h-16 text-accent neon-pulse-accent" />
               <Badge variant="outline" className="bg-accent/15 text-accent border-accent/25 text-[12px] font-black tracking-[0.6em] px-12 py-5 rounded-full uppercase">Instrument Alchemist</Badge>
            </div>
            <CardTitle className="text-7xl font-headline font-black tracking-tighter uppercase italic">Create New Sound</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-2xl max-w-2xl leading-relaxed">
              Describe a sound you imagine, and the AI Alchemist will build a professional instrument patch for you.
            </CardDescription>
          </div>
          
          <div className="w-32 h-32 rounded-[4rem] bg-accent/10 flex items-center justify-center text-accent border border-accent/20 shadow-3xl animate-float">
             <Brain className="w-16 h-16" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-24 pt-0 space-y-24">
        <div className="space-y-10">
          <div className="flex items-center gap-6 ml-8">
             <Fingerprint className="w-6 h-6 text-accent" />
             <span className="text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Describe your instrument</span>
          </div>
          <Input 
            placeholder="e.g. A haunting cinematic cello with deep reverb..." 
            value={prompt} 
            onChange={(e) => setPrompt(e.target.value)}
            className="bg-white/5 border-white/15 text-3xl h-32 rounded-[4rem] focus:ring-accent/50 transition-all font-medium px-16 shadow-inner"
          />
          <Button 
            onClick={designSound} 
            disabled={isProcessing || !prompt} 
            className="w-full h-36 bg-accent text-accent-foreground font-black text-5xl rounded-[4rem] shadow-[0_50px_150px_rgba(6,182,212,0.5)] hover:scale-[1.02] transition-all gap-10 group relative overflow-hidden"
          >
            {isProcessing ? "Alchemist is thinking..." : "Perform Alchemy"}
          </Button>
        </div>

        {patch && (
          <div className="p-16 bg-white/5 rounded-[5rem] border border-accent/30 space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="flex justify-between items-center">
              <span className="text-4xl font-black uppercase italic text-accent neon-text-accent">{patch.patchName}</span>
              <div className="w-4 h-4 rounded-full bg-accent neon-pulse-accent" />
            </div>
            <p className="text-2xl text-muted-foreground leading-relaxed font-medium">"{patch.description}"</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="p-10 bg-black/40 rounded-[3.5rem] border border-white/5">
                <span className="text-[12px] font-black text-muted-foreground uppercase block mb-4 tracking-[0.3em]">Neural Layout</span>
                <p className="text-xl font-mono text-foreground">{patch.designReasoning}</p>
              </div>
              <div className="p-10 bg-black/40 rounded-[3.5rem] border border-white/5">
                <span className="text-[12px] font-black text-muted-foreground uppercase block mb-4 tracking-[0.3em]">Filters Applied</span>
                <p className="text-xl font-mono text-foreground">{patch.parameters.filterSettings.type} - Active</p>
              </div>
            </div>
            
            <Button className="w-full h-24 text-2xl font-black uppercase bg-white/5 hover:bg-white/10 border border-white/15 rounded-[3rem]">
              Add to DAW Rack
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
