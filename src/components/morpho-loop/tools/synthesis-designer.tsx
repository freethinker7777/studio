
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Zap, Cpu, Save, Sparkles, Wand2 } from "lucide-react";
import { neuralSoundDesigner } from "@/ai/flows/neural-sound-designer";

export function SynthesisDesigner() {
  const [prompt, setPrompt] = useState("");
  const [engine, setEngine] = useState<any>("3xOSC (Subtractive)");
  const [isProcessing, setIsProcessing] = useState(false);
  const [patch, setPatch] = useState<any>(null);
  
  const { toast } = useToast();

  const designSound = async () => {
    if (!prompt) return;
    setIsProcessing(true);
    try {
      const result = await neuralSoundDesigner({ prompt, engineType: engine });
      setPatch(result);
      toast({ title: "Patch Generated", description: `"${result.patchName}" has been designed using ${engine} logic.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Design Failed", description: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-accent/20">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" />
          Neural Synthesis Core
        </CardTitle>
        <CardDescription>Generate VST architectures based on legacy subtractive and FM models.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Select value={engine} onValueChange={setEngine}>
            <SelectTrigger className="bg-white/5 border-white/10 text-xs font-bold uppercase">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3xOSC (Subtractive)">3xOSC (Subtractive)</SelectItem>
              <SelectItem value="DX10 (FM)">DX10 (FM)</SelectItem>
              <SelectItem value="Harmor (Additive)">Harmor (Additive)</SelectItem>
              <SelectItem value="Autogun (Metallic)">Autogun (Metallic)</SelectItem>
            </SelectContent>
          </Select>
          <Input 
            placeholder="Describe the sound (e.g. 'Warm 3xOSC pad')" 
            value={prompt} 
            onChange={(e) => setPrompt(e.target.value)}
            className="bg-white/5 border-white/10"
          />
        </div>
        <Button onClick={designSound} disabled={isProcessing || !prompt} className="w-full bg-accent text-accent-foreground font-bold">
          {isProcessing ? "Architecting Patch..." : "Design Neural Patch"}
        </Button>

        {patch && (
          <div className="p-4 bg-white/5 rounded-lg border border-accent/20 space-y-3 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase text-accent">{patch.patchName}</span>
              <Sparkles className="w-3 h-3 text-accent animate-pulse" />
            </div>
            <p className="text-[10px] text-muted-foreground leading-snug">{patch.description}</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 bg-black/20 rounded border border-white/5">
                <span className="text-[8px] font-bold text-muted-foreground uppercase block mb-1">Filter</span>
                <span className="text-[10px] font-mono">{patch.parameters.filterSettings.type}</span>
              </div>
              <div className="p-2 bg-black/20 rounded border border-white/5">
                <span className="text-[8px] font-bold text-muted-foreground uppercase block mb-1">Oscillators</span>
                <span className="text-[10px] font-mono">{patch.parameters.oscillatorConfig.length} Active</span>
              </div>
            </div>
            <Button variant="outline" className="w-full h-8 text-[10px] font-bold border-accent/20 text-accent hover:bg-accent/10">
              Apply to DAW
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
