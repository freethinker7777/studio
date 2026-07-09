
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  HelpCircle, 
  Sparkles, 
  Zap, 
  Brain, 
  Layers, 
  Music, 
  Layout, 
  Share2, 
  Copy, 
  Check, 
  Twitter, 
  Globe,
  Star,
  Mic,
  Fingerprint,
  Drum,
  Waves
} from "lucide-react";
import { cn } from "@/lib/utils";

export function GuideView() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const promoUrl = "https://morpholoop.ai";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(promoUrl);
    setCopied(true);
    toast({ title: "Link Copied!", description: "Share the future of music with your friends." });
    setTimeout(() => setCopied(false), 2000);
  };

  const steps = [
    {
      title: "1. Capture",
      desc: "Upload a song, hum a tune, or beatbox a rhythm. Our AI listens to your creative signal.",
      icon: Mic,
      color: "text-primary"
    },
    {
      title: "2. Analyze",
      desc: "The AI 'Brain' reads your sound to find the tempo grid, the key, and chord DNA (Chromagram).",
      icon: Fingerprint,
      color: "text-accent"
    },
    {
      title: "3. Unweave",
      desc: "The 'Magic Splitter' unweaves your song into four pieces: Vocals, Drums, Bass, and Music.",
      icon: Layers,
      color: "text-primary"
    },
    {
      title: "4. Resequence",
      desc: "The 'Harmonic Wave Resequencer' builds a new band that changes shape to fit your song's DNA.",
      icon: Waves,
      color: "text-accent"
    },
    {
      title: "5. Arrange",
      desc: "Drag and drop your DNA components onto a timeline to build your final production.",
      icon: Layout,
      color: "text-foreground"
    },
    {
      title: "6. Cognition",
      desc: "Get an expert deconstruction report explaining the feelings and secrets of your track.",
      icon: Brain,
      color: "text-primary"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-32 animate-in fade-in duration-1000">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center gap-4 px-8 py-3 bg-primary/10 border border-primary/20 rounded-full mb-4">
           <Star className="w-5 h-5 text-primary fill-primary" />
           <span className="text-[12px] font-black uppercase tracking-[0.5em] text-primary">Pro Studio Made Simple</span>
        </div>
        <h2 className="text-6xl md:text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">
          How To<span className="text-primary neon-text-primary">Morpho</span>
        </h2>
        <p className="text-muted-foreground text-xl md:text-3xl font-medium max-w-4xl mx-auto leading-tight">
          Create professional music using high-tech AI, tuned to the **Harmonic Wave Resequencer**.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <Card key={i} className="glass-panel border-white/10 bg-white/[0.02] rounded-[3.5rem] p-10 hover:border-primary/40 transition-all group shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
               <span className="text-8xl font-black italic">{i + 1}</span>
            </div>
            <div className={cn("w-20 h-20 rounded-[2rem] bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform shadow-3xl", step.color)}>
               <step.icon className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-4">{step.title}</h3>
            <p className="text-lg text-muted-foreground font-medium leading-relaxed">{step.desc}</p>
          </Card>
        ))}
      </div>

      {/* Rhythmic & Harmonic Conditioning Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
         <div className="p-16 rounded-[4rem] bg-white/[0.03] border border-white/10 flex flex-col gap-6 group hover:border-accent/40 transition-all">
            <div className="p-4 w-fit rounded-2xl bg-accent/10 text-accent">
               <Waves className="w-8 h-8" />
            </div>
            <h4 className="text-3xl font-black uppercase italic tracking-tighter">Harmonic Wave Resequencer</h4>
            <p className="text-muted-foreground leading-relaxed text-lg font-medium">
              We use **Chromagram Conditioning** to align AI instruments with your chords. Instead of just playing random notes, the AI "resequences" its harmonic waves to fit inside your song's DNA like a puzzle piece.
            </p>
         </div>
         <div className="p-16 rounded-[4rem] bg-white/[0.03] border border-white/10 flex flex-col gap-6 group hover:border-primary/40 transition-all">
            <div className="p-4 w-fit rounded-2xl bg-primary/10 text-primary">
               <Drum className="w-8 h-8" />
            </div>
            <h4 className="text-3xl font-black uppercase italic tracking-tighter">Percussion Power</h4>
            <p className="text-muted-foreground leading-relaxed text-lg font-medium">
              We use **Madmom RNNs** to detect drum transients. When you beatbox or tap a rhythm, our AI Band tracks the energy spikes and generates instruments that hit perfectly on your grid.
            </p>
         </div>
      </div>

      <Card className="glass-panel border-accent/20 bg-accent/5 rounded-[5rem] overflow-hidden shadow-glow-accent">
        <CardContent className="p-16 md:p-24 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="space-y-8 max-w-xl text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-4">
               <Share2 className="w-10 h-10 text-accent animate-pulse" />
               <Badge className="bg-accent text-black font-black uppercase px-6 py-1.5 rounded-full">Promote MorphoLoop</Badge>
            </div>
            <h3 className="text-5xl font-black uppercase italic tracking-tighter leading-none">Spread the <span className="text-accent neon-text-accent">Signal</span></h3>
            <p className="text-xl text-muted-foreground font-medium">
              Loving the AI magic? Help us grow by sharing MorphoLoop with your producer circle and followers.
            </p>
          </div>

          <div className="w-full max-w-md space-y-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-primary rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative bg-black/80 border border-white/20 rounded-[2rem] h-24 flex items-center px-8 justify-between">
                <span className="text-lg font-black font-mono tracking-tight text-muted-foreground">morpholoop.ai</span>
                <Button 
                  onClick={handleCopyLink}
                  className="h-14 px-8 bg-accent text-accent-foreground font-black uppercase rounded-xl hover:scale-105 transition-all gap-3"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  {copied ? "COPIED" : "COPY LINK"}
                </Button>
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" className="flex-1 h-16 rounded-[1.5rem] border-white/10 bg-white/5 font-black uppercase tracking-widest gap-3 hover:bg-sky-500/20 hover:text-sky-400 hover:border-sky-500/30">
                <Twitter className="w-5 h-5" /> Twitter
              </Button>
              <Button variant="outline" className="flex-1 h-16 rounded-[1.5rem] border-white/10 bg-white/5 font-black uppercase tracking-widest gap-3 hover:bg-emerald-500/20 hover:text-emerald-400 hover:border-emerald-500/30">
                <Globe className="w-5 h-5" /> Website
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
