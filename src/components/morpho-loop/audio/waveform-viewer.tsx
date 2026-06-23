
"use client";

import React, { useEffect, useRef } from "react";

interface WaveformViewerProps {
  audioDataUri?: string;
  color?: string;
  height?: number;
  className?: string;
  progress?: number; // 0 to 1
  startMarker?: number; // 0 to 1
  endMarker?: number; // 0 to 1
}

export function WaveformViewer({ 
  audioDataUri, 
  color = "hsl(var(--primary))", 
  height = 80,
  className,
  progress = 0,
  startMarker = 0,
  endMarker = 1
}: WaveformViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioDataRef = useRef<Float32Array | null>(null);

  useEffect(() => {
    if (!audioDataUri || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const decodeAndCache = async () => {
      try {
        let arrayBuffer: ArrayBuffer;
        
        // Check if it's a data URI or a standard URL
        if (audioDataUri.startsWith('data:')) {
          const base64 = audioDataUri.split(",")[1];
          const binaryString = window.atob(base64);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          arrayBuffer = bytes.buffer;
        } else {
          const response = await fetch(audioDataUri);
          arrayBuffer = await response.arrayBuffer();
        }
        
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        audioDataRef.current = audioBuffer.getChannelData(0);
        render();
      } catch (err) {
        console.error("Error decoding audio:", err);
      }
    };

    const render = () => {
      if (!audioDataRef.current || !ctx) return;
      const data = audioDataRef.current;
      const step = Math.ceil(data.length / canvas.width);
      const amp = canvas.height / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw markers overlay background
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.fillRect(startMarker * canvas.width, 0, (endMarker - startMarker) * canvas.width, canvas.height);

      // Draw Waveform
      ctx.fillStyle = color;
      for (let i = 0; i < canvas.width; i++) {
        let min = 1.0;
        let max = -1.0;
        for (let j = 0; j < step; j++) {
          const datum = data[i * step + j];
          if (datum < min) min = datum;
          if (datum > max) max = datum;
        }
        
        // Dim the waveform outside markers
        const xPosNormalized = i / canvas.width;
        ctx.globalAlpha = (xPosNormalized >= startMarker && xPosNormalized <= endMarker) ? 0.8 : 0.2;
        
        ctx.fillRect(i, (1 + min) * amp, 1, Math.max(1, (max - min) * amp));
      }

      // Draw Playhead
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = "hsl(var(--accent))";
      ctx.fillRect(progress * canvas.width, 0, 2, canvas.height);

      // Draw Markers Lines
      ctx.fillStyle = "white";
      ctx.fillRect(startMarker * canvas.width, 0, 1, canvas.height);
      ctx.fillRect(endMarker * canvas.width, 0, 1, canvas.height);
    };

    decodeAndCache();
  }, [audioDataUri, color, progress, startMarker, endMarker]);

  return (
    <div className={className}>
      <canvas 
        ref={canvasRef} 
        width={1000} 
        height={height} 
        className="w-full h-full"
      />
    </div>
  );
}

