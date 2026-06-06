
"use client";

import React, { useEffect, useRef } from "react";

interface WaveformViewerProps {
  audioDataUri?: string;
  color?: string;
  height?: number;
  className?: string;
}

export function WaveformViewer({ 
  audioDataUri, 
  color = "hsl(var(--primary))", 
  height = 80,
  className 
}: WaveformViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!audioDataUri || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Decode audio and draw waveform
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const draw = async () => {
      try {
        const base64 = audioDataUri.split(",")[1];
        const binaryString = window.atob(base64);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        
        const audioBuffer = await audioContext.decodeAudioData(bytes.buffer);
        const data = audioBuffer.getChannelData(0);
        const step = Math.ceil(data.length / canvas.width);
        const amp = canvas.height / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = color;

        for (let i = 0; i < canvas.width; i++) {
          let min = 1.0;
          let max = -1.0;
          for (let j = 0; j < step; j++) {
            const datum = data[i * step + j];
            if (datum < min) min = datum;
            if (datum > max) max = datum;
          }
          ctx.fillRect(i, (1 + min) * amp, 1, Math.max(1, (max - min) * amp));
        }
      } catch (err) {
        console.error("Error drawing waveform:", err);
      }
    };

    draw();
  }, [audioDataUri, color]);

  return (
    <div className={className}>
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={height} 
        className="w-full h-full opacity-80"
      />
    </div>
  );
}
