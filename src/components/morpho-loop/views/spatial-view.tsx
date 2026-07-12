"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import { useWorkstation, SessionStem } from "../morpho-shell";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Settings, 
  Volume2, 
  Orbit, 
  Compass, 
  Zap, 
  Activity, 
  ChevronRight, 
  Info,
  Maximize2,
  HelpCircle,
  Sparkles,
  Shuffle,
  Grid3X3,
  Sliders,
  Disc,
  X,
  VolumeX,
  SlidersHorizontal
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

// --- Types for the 3D Projection Engine ---
interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint {
  sx: number;
  sy: number;
  scale: number;
  depth: number;
}

interface Particle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  color: string;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  orbitRadius?: number;
  orbitSpeed?: number;
  angle?: number;
  trackId?: number;
}

interface VirtualStem {
  id: string;
  name: string;
  type: string;
  color: string;
  x: number; // -100 to 100
  y: number; // -100 to 100 (height represent volume/gain, 100 = full volume)
  z: number; // -100 to 100
  muted: boolean;
  soloed: boolean;
  pulseAmp: number;
  waveHistory: number[];
}

export function SpatialLabView() {
  const {
    isPlaying,
    setIsPlaying,
    bpm,
    setBpm,
    targetKey,
    setTargetKey,
    sessionStems,
    performancePads,
    triggerPad,
    sequencerRows,
    toggleSequencerStep,
    activeStep,
    effortlessMode,
    setEffortlessMode
  } = useWorkstation();

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // --- UI and Engine State Controls ---
  const [selectedStemId, setSelectedStemId] = useState<string | null>(null);
  const [showGuides, setShowGuides] = useState(true);
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [isAutoOrbit, setIsAutoOrbit] = useState(true);
  const [sceneStyle, setSceneStyle] = useState<"cosmic" | "cyber" | "wireframe">("cosmic");
  const [hudScale, setHudScale] = useState(1);
  const [notification, setNotification] = useState<string | null>("Initialize 3D Neural Soundstage... Done.");

  // Temporary message dismisser
  useEffect(() => {
    if (notification) {
      const t = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(t);
    }
  }, [notification]);

  // --- Interactive Audio Stems Simulation ---
  // If the user has uploaded stems, map them; otherwise, create awesome holographic virtual stems.
  const [stems, setStems] = useState<VirtualStem[]>([]);

  useEffect(() => {
    if (sessionStems.length > 0) {
      // Map loaded stems from context to 3D positions
      const colors = ["#8C66FF", "#84A1FF", "#FF84A1", "#84FFC9"];
      const initialized = sessionStems.map((s, idx) => {
        // Place them in different quadrants in 3D space
        const angle = (idx / sessionStems.length) * Math.PI * 2;
        return {
          id: s.id,
          name: s.name.toUpperCase(),
          type: s.type,
          color: idx < colors.length ? colors[idx] : "#8C66FF",
          x: Math.cos(angle) * 60,
          y: 20, // baseline volume height
          z: Math.sin(angle) * 60,
          muted: false,
          soloed: false,
          pulseAmp: 0,
          waveHistory: Array(20).fill(0)
        };
      });
      setStems(initialized);
    } else {
      // Create rich holographic placeholder stems
      setStems([
        { id: "v-stem-1", name: "LUNAR KICK", type: "drum", color: "#84A1FF", x: -50, y: 40, z: -40, muted: false, soloed: false, pulseAmp: 0, waveHistory: Array(20).fill(0) },
        { id: "v-stem-2", name: "ASTRAL SNARE", type: "drum", color: "#FF84A1", x: 50, y: 10, z: -50, muted: false, soloed: false, pulseAmp: 0, waveHistory: Array(20).fill(0) },
        { id: "v-stem-3", name: "NEBULA BASS", type: "bass", color: "#8C66FF", x: -40, y: 60, z: 50, muted: false, soloed: false, pulseAmp: 0, waveHistory: Array(20).fill(0) },
        { id: "v-stem-4", name: "COSMIC VOCAL", type: "vocal", color: "#84FFC9", x: 40, y: 30, z: 40, muted: false, soloed: false, pulseAmp: 0, waveHistory: Array(20).fill(0) },
      ]);
    }
  }, [sessionStems]);

  // Handle Mute / Solo triggers
  const toggleMute = (id: string) => {
    setStems(prev => prev.map(s => {
      if (s.id === id) {
        const nextMuted = !s.muted;
        setNotification(`${s.name} ${nextMuted ? "MUTED" : "UNMUTED"}`);
        return { ...s, muted: nextMuted, soloed: nextMuted ? false : s.soloed };
      }
      return s;
    }));
  };

  const toggleSolo = (id: string) => {
    setStems(prev => {
      const target = prev.find(s => s.id === id);
      if (!target) return prev;
      const nextSoloed = !target.soloed;
      setNotification(`${target.name} ${nextSoloed ? "SOLO ACTIVE" : "SOLO INACTIVE"}`);
      return prev.map(s => {
        if (s.id === id) {
          return { ...s, soloed: nextSoloed, muted: false };
        }
        // If solo is activated, other tracks get soft-muted
        return { ...s, soloed: false };
      });
    });
  };

  // --- 3D Camera Controls State ---
  const cameraRef = useRef({
    yaw: 0.5,       // horizontal rotation
    pitch: 0.45,    // vertical rotation
    zoom: 1.3,      // viewport scale
    fov: 350,       // perspective camera distance
    cameraDistance: 280,
    targetYaw: 0.5,
    targetPitch: 0.45,
    targetZoom: 1.3,
  });

  const mouseStateRef = useRef({
    isMouseDown: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    draggedStemId: null as string | null,
    dragPlaneY: 0,
    isHoveringSomething: false
  });

  // Keep track of projected positions to perform mouse hit-testing
  const projectedItemsRef = useRef<{
    stems: { id: string; sx: number; sy: number; size: number }[];
    pads: { id: string; sx: number; sy: number; size: number }[];
    seqSteps: { rowId: string; stepIdx: number; sx: number; sy: number; size: number }[];
  }>({ stems: [], pads: [], seqSteps: [] });

  const [hoveredElement, setHoveredElement] = useState<{
    type: "stem" | "pad" | "step";
    id: string;
    extra?: number;
  } | null>(null);

  // --- Particles Cache ---
  const particlesRef = useRef<Particle3D[]>([]);

  // Spawn visual wave bursts
  const triggerBurst = (x: number, y: number, z: number, color: string, count: number = 15) => {
    for (let i = 0; i < count; i++) {
      const speed = 1.5 + Math.random() * 2.5;
      const angle = Math.random() * Math.PI * 2;
      const elev = (Math.random() - 0.5) * Math.PI;
      particlesRef.current.push({
        x,
        y,
        z,
        vx: Math.cos(angle) * Math.cos(elev) * speed,
        vy: Math.sin(elev) * speed,
        vz: Math.sin(angle) * Math.cos(elev) * speed,
        color,
        size: 1 + Math.random() * 2.5,
        alpha: 1,
        life: 0,
        maxLife: 30 + Math.random() * 25
      });
    }
  };

  // Trigger drum pad with visuals
  const handleTriggerPad3D = (padId: string) => {
    triggerPad(padId);
    
    // Find the 3D pad coordinates to trigger a visual burst
    const padIdx = performancePads.findIndex(p => p.id === padId);
    if (padIdx !== -1) {
      const row = Math.floor(padIdx / 4);
      const col = padIdx % 4;
      const padX = (col - 1.5) * 22;
      const padY = -50; // Pad floor height
      const padZ = (row - 1.5) * 22 + 40; // Push forward
      triggerBurst(padX, padY, padZ, "#8C66FF", 18);
    }
  };

  // Keyboard controls listener (1-4, q-r, a-f, z-v)
  const keyMap: Record<string, string> = {
    "1": "pad-1", "2": "pad-2", "3": "pad-3", "4": "pad-4",
    "q": "pad-5", "w": "pad-6", "e": "pad-7", "r": "pad-8",
    "a": "pad-9", "s": "pad-10", "d": "pad-11", "f": "pad-12",
    "z": "pad-13", "x": "pad-14", "c": "pad-15", "v": "pad-16"
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (keyMap[key]) {
        e.preventDefault();
        handleTriggerPad3D(keyMap[key]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [performancePads]);

  // --- Real-time Render Loop ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let localActiveStep = activeStep;
    let lastStepTime = Date.now();
    let frameCount = 0;

    // Handle high DPI screens
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initial particles setup
    const initializeParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < 150; i++) {
        const radius = 60 + Math.random() * 90;
        const speed = 0.003 + Math.random() * 0.006;
        const angle = Math.random() * Math.PI * 2;
        particlesRef.current.push({
          x: radius * Math.cos(angle),
          y: (Math.random() - 0.5) * 60,
          z: radius * Math.sin(angle),
          vx: 0, vy: 0, vz: 0,
          orbitRadius: radius,
          orbitSpeed: speed,
          angle: angle,
          color: ["#8C66FF", "#84A1FF", "#84FFC9", "#FF84A1"][Math.floor(Math.random() * 4)],
          size: 0.5 + Math.random() * 1.5,
          alpha: 0.2 + Math.random() * 0.6,
          life: 0,
          maxLife: 99999
        });
      }
    };
    initializeParticles();

    // 3D Projection math helper
    const project = (pt: Point3D, yaw: number, pitch: number, camera: typeof cameraRef.current, width: number, height: number): ProjectedPoint => {
      // Translate coordinates to center camera view
      // Rotate around Y-axis (Yaw)
      const xCos = Math.cos(yaw);
      const xSin = Math.sin(yaw);
      const x1 = pt.x * xCos - pt.z * xSin;
      const z1 = pt.x * xSin + pt.z * xCos;

      // Rotate around X-axis (Pitch)
      const yCos = Math.cos(pitch);
      const ySin = Math.sin(pitch);
      const y2 = pt.y * yCos - z1 * ySin;
      const z2 = pt.y * ySin + z1 * yCos;

      // Translate in depth
      const depth = z2 + camera.cameraDistance;

      // Perspective divide
      const scale = camera.fov / Math.max(1, depth);

      // Center projected screen space
      const sx = (width / 2) + x1 * scale * camera.zoom;
      const sy = (height / 2) - y2 * scale * camera.zoom; // invert Y for Screen Coordinates

      return { sx, sy, scale, depth };
    };

    // --- Main loop logic ---
    const render = () => {
      frameCount++;
      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;

      // Clean canvas with deep dark, slightly translucent gradient
      ctx.fillStyle = "#090710";
      ctx.fillRect(0, 0, width, height);

      // Draw modern background grid or radial pulse
      const centerGrad = ctx.createRadialGradient(width / 2, height / 2, 5, width / 2, height / 2, Math.max(width, height) * 0.8);
      centerGrad.addColorStop(0, "rgba(140, 102, 255, 0.05)");
      centerGrad.addColorStop(0.5, "rgba(13, 11, 21, 0)");
      ctx.fillStyle = centerGrad;
      ctx.fillRect(0, 0, width, height);

      // Grab camera state and smooth transition towards targets
      const cam = cameraRef.current;
      if (isAutoOrbit && !mouseStateRef.current.isMouseDown) {
        cam.targetYaw += 0.0015; // Slow rotation
      }

      // Easing for smooth camera controls
      cam.yaw += (cam.targetYaw - cam.yaw) * 0.1;
      cam.pitch += (cam.targetPitch - cam.pitch) * 0.1;
      cam.zoom += (cam.targetZoom - cam.zoom) * 0.1;

      // Bounds checking on Pitch
      cam.pitch = Math.max(0.1, Math.min(Math.PI / 2 - 0.05, cam.pitch));

      // Reset projected objects list to do mouse hits in React
      projectedItemsRef.current = { stems: [], pads: [], seqSteps: [] };

      // --- Draw 3D Base Coordinate Plane Grid & Rings ---
      if (showGuides) {
        ctx.strokeStyle = "rgba(132, 161, 255, 0.03)";
        ctx.lineWidth = 1;
        // Circular Rings
        const ringRadii = [30, 60, 90, 120];
        ringRadii.forEach(r => {
          ctx.beginPath();
          for (let theta = 0; theta <= Math.PI * 2 + 0.1; theta += 0.1) {
            const pt = project({ x: r * Math.cos(theta), y: 0, z: r * Math.sin(theta) }, cam.yaw, cam.pitch, cam, width, height);
            if (theta === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.stroke();
        });

        // Cross-axes
        ctx.strokeStyle = "rgba(140, 102, 255, 0.04)";
        const axisLines = [
          [{ x: -120, y: 0, z: 0 }, { x: 120, y: 0, z: 0 }],
          [{ x: 0, y: 0, z: -120 }, { x: 0, y: 0, z: 120 }]
        ];
        axisLines.forEach(line => {
          const ptStart = project(line[0], cam.yaw, cam.pitch, cam, width, height);
          const ptEnd = project(line[1], cam.yaw, cam.pitch, cam, width, height);
          ctx.beginPath();
          ctx.moveTo(ptStart.sx, ptStart.sy);
          ctx.lineTo(ptEnd.sx, ptEnd.sy);
          ctx.stroke();
        });
      }

      // --- Draw Particles (Neural Energy Waves) ---
      if (particlesEnabled) {
        particlesRef.current.forEach((p, idx) => {
          // If orbiting particle, update its angle
          if (p.orbitRadius !== undefined && p.orbitSpeed !== undefined && p.angle !== undefined) {
            const speedFactor = isPlaying ? 1 + (bpm - 120) * 0.005 : 0.5;
            p.angle += p.orbitSpeed * speedFactor;
            p.x = p.orbitRadius * Math.cos(p.angle);
            p.z = p.orbitRadius * Math.sin(p.angle);
            // Oscillate Y height based on index to create flowing ocean wave
            p.y = Math.sin(p.angle * 3 + idx) * 12 + Math.cos(p.angle * 1.5) * 8;
          } else {
            // Exploding physics particle
            p.x += p.vx;
            p.y += p.vy;
            p.z += p.vz;
            p.alpha -= 0.025; // Fade out
            p.life++;
          }

          // Project particle to screen
          const proj = project({ x: p.x, y: p.y, z: p.z }, cam.yaw, cam.pitch, cam, width, height);

          // Draw particle if in front of camera
          if (proj.depth > 10) {
            const size = Math.max(0.5, p.size * (proj.scale * 0.45));
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.beginPath();
            ctx.arc(proj.sx, proj.sy, size, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // Filter expired exploding particles
        particlesRef.current = particlesRef.current.filter(p => p.life < p.maxLife && p.alpha > 0);
        ctx.globalAlpha = 1.0;
      }

      // --- Draw 3D Double-Helix Sequencer Loop ---
      // A cylindrical wrap of the 4 sequencer tracks (Kick, Snare, Bass, Synth)
      // 16 steps per track, rotating around the center Y-axis
      const seqRadiusBase = 80;
      const seqHeightOffset = -15;
      const seqHeightSpacing = 16;
      const trackRowIds = ["kick", "snare", "bass", "synth"];
      const trackColors = ["#84A1FF", "#FF84A1", "#8C66FF", "#84FFC9"];

      sequencerRows.forEach((row, rowIdx) => {
        const rowColor = trackColors[rowIdx];
        const rowHeight = seqHeightOffset + (rowIdx - 1.5) * seqHeightSpacing;
        const rowRadius = seqRadiusBase;

        row.steps.forEach((step, stepIdx) => {
          // Position step around circular orbit
          const stepAngle = (stepIdx / 16) * Math.PI * 2;
          // Add small rotation to coordinate system so it matches the camera flow
          const stepX = rowRadius * Math.cos(stepAngle);
          const stepZ = rowRadius * Math.sin(stepAngle);

          const stepPos3D = { x: stepX, y: rowHeight, z: stepZ };
          const proj = project(stepPos3D, cam.yaw, cam.pitch, cam, width, height);

          if (proj.depth > 10) {
            const isActiveStep = activeStep === stepIdx;
            const size = Math.max(2.5, (step ? 5 : 2.5) * (proj.scale * 0.4));
            
            // Register coordinates for click detection
            projectedItemsRef.current.seqSteps.push({
              rowId: row.id,
              stepIdx,
              sx: proj.sx,
              sy: proj.sy,
              size: size * 2.2
            });

            // Hover highlighting
            const isHovered = hoveredElement?.type === "step" && hoveredElement.id === row.id && hoveredElement.extra === stepIdx;

            // Draw connecting lines between steps
            if (stepIdx > 0) {
              const prevAngle = ((stepIdx - 1) / 16) * Math.PI * 2;
              const prevX = rowRadius * Math.cos(prevAngle);
              const prevZ = rowRadius * Math.sin(prevAngle);
              const prevProj = project({ x: prevX, y: rowHeight, z: prevZ }, cam.yaw, cam.pitch, cam, width, height);
              ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(prevProj.sx, prevProj.sy);
              ctx.lineTo(proj.sx, proj.sy);
              ctx.stroke();
            }

            // Draw active playhead sweep line
            if (isActiveStep && isPlaying) {
              // Glowing column segment
              ctx.strokeStyle = `rgba(132, 161, 255, 0.25)`;
              ctx.lineWidth = 2;
              const playheadBottom = project({ x: stepX, y: -40, z: stepZ }, cam.yaw, cam.pitch, cam, width, height);
              const playheadTop = project({ x: stepX, y: 40, z: stepZ }, cam.yaw, cam.pitch, cam, width, height);
              ctx.beginPath();
              ctx.moveTo(playheadBottom.sx, playheadBottom.sy);
              ctx.lineTo(playheadTop.sx, playheadTop.sy);
              ctx.stroke();
            }

            // Draw actual step node
            ctx.beginPath();
            ctx.arc(proj.sx, proj.sy, size, 0, Math.PI * 2);

            if (step) {
              // Illuminated step
              const radialGrad = ctx.createRadialGradient(proj.sx, proj.sy, 0, proj.sx, proj.sy, size);
              radialGrad.addColorStop(0, "#FFFFFF");
              radialGrad.addColorStop(0.3, rowColor);
              radialGrad.addColorStop(1, "rgba(0,0,0,0.8)");
              ctx.fillStyle = radialGrad;
              ctx.fill();

              // Add neon outer ring for the currently active step
              if (isActiveStep && isPlaying) {
                ctx.strokeStyle = "#FFFFFF";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(proj.sx, proj.sy, size * 1.8, 0, Math.PI * 2);
                ctx.stroke();

                // Spawn spark particles occasionally
                if (frameCount % 4 === 0) {
                  triggerBurst(stepX, rowHeight, stepZ, rowColor, 2);
                }
              }
            } else {
              // Inactive dark cell
              ctx.fillStyle = isHovered ? "rgba(255, 255, 255, 0.25)" : "rgba(255, 255, 255, 0.06)";
              ctx.fill();
              ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.arc(proj.sx, proj.sy, size, 0, Math.PI * 2);
              ctx.stroke();
            }

            // Draw a subtle halo if hovered
            if (isHovered) {
              ctx.strokeStyle = "rgba(132, 161, 255, 0.6)";
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.arc(proj.sx, proj.sy, size * 1.6, 0, Math.PI * 2);
              ctx.stroke();
            }
          }
        });
      });

      // --- Draw 3D Holographic Drum Pads Grid (Slanted Console) ---
      // Placing 16 pads in a 4x4 grid in space, slightly pushed forward and tilted down.
      // Floor center is around x:0, y:-50, z:40.
      const padSpacing = 16;
      const padWidth = 6.5;
      const padThickness = 2.5;

      performancePads.forEach((pad, padIdx) => {
        const row = Math.floor(padIdx / 4);
        const col = padIdx % 4;

        // Position coordinates centered around (0, -45, 40)
        const padX = (col - 1.5) * padSpacing;
        const padY = -40; // Flat console height
        const padZ = (row - 1.5) * padSpacing + 35; // Pushed forward towards camera

        // Calculate 3D vertices of the Pad cube top face
        // Deform downwards if isPlaying is active (simulating depression)
        const depthPressed = pad.isPlaying ? 2.0 : 0;
        const currentY = padY - depthPressed;

        const pTop0 = { x: padX - padWidth, y: currentY, z: padZ - padWidth };
        const pTop1 = { x: padX + padWidth, y: currentY, z: padZ - padWidth };
        const pTop2 = { x: padX + padWidth, y: currentY, z: padZ + padWidth };
        const pTop3 = { x: padX - padWidth, y: currentY, z: padZ + padWidth };

        const pBot0 = { x: padX - padWidth, y: currentY - padThickness, z: padZ - padWidth };
        const pBot1 = { x: padX + padWidth, y: currentY - padThickness, z: padZ - padWidth };
        const pBot2 = { x: padX + padWidth, y: currentY - padThickness, z: padZ + padWidth };
        const pBot3 = { x: padX - padWidth, y: currentY - padThickness, z: padZ + padWidth };

        // Project vertices
        const sTop0 = project(pTop0, cam.yaw, cam.pitch, cam, width, height);
        const sTop1 = project(pTop1, cam.yaw, cam.pitch, cam, width, height);
        const sTop2 = project(pTop2, cam.yaw, cam.pitch, cam, width, height);
        const sTop3 = project(pTop3, cam.yaw, cam.pitch, cam, width, height);

        const sBot0 = project(pBot0, cam.yaw, cam.pitch, cam, width, height);
        const sBot1 = project(pBot1, cam.yaw, cam.pitch, cam, width, height);
        const sBot2 = project(pBot2, cam.yaw, cam.pitch, cam, width, height);
        const sBot3 = project(pBot3, cam.yaw, cam.pitch, cam, width, height);

        if (sTop0.depth > 10) {
          // Calculate screen center for hover check
          const sCenterX = (sTop0.sx + sTop1.sx + sTop2.sx + sTop3.sx) / 4;
          const sCenterY = (sTop0.sy + sTop1.sy + sTop2.sy + sTop3.sy) / 4;

          projectedItemsRef.current.pads.push({
            id: pad.id,
            sx: sCenterX,
            sy: sCenterY,
            size: padWidth * (sTop0.scale * 0.95)
          });

          const isHovered = hoveredElement?.type === "pad" && hoveredElement.id === pad.id;

          // Color themes based on category
          let padBaseColor = "rgba(255, 255, 255, 0.04)";
          let padBorderColor = "rgba(255, 255, 255, 0.15)";
          let activeGlow = "#8C66FF";

          if (pad.category === "drum") {
            padBaseColor = isHovered ? "rgba(132, 161, 255, 0.15)" : "rgba(132, 161, 255, 0.05)";
            padBorderColor = isHovered ? "rgba(132, 161, 255, 0.5)" : "rgba(132, 161, 255, 0.2)";
            activeGlow = "#84A1FF";
          } else if (pad.category === "bass") {
            padBaseColor = isHovered ? "rgba(140, 102, 255, 0.15)" : "rgba(140, 102, 255, 0.05)";
            padBorderColor = isHovered ? "rgba(140, 102, 255, 0.5)" : "rgba(140, 102, 255, 0.2)";
            activeGlow = "#8C66FF";
          } else if (pad.category === "synth") {
            padBaseColor = isHovered ? "rgba(132, 255, 201, 0.15)" : "rgba(132, 255, 201, 0.05)";
            padBorderColor = isHovered ? "rgba(132, 255, 201, 0.5)" : "rgba(132, 255, 201, 0.2)";
            activeGlow = "#84FFC9";
          } else {
            // FX
            padBaseColor = isHovered ? "rgba(255, 132, 161, 0.15)" : "rgba(255, 132, 161, 0.05)";
            padBorderColor = isHovered ? "rgba(255, 132, 161, 0.5)" : "rgba(255, 132, 161, 0.2)";
            activeGlow = "#FF84A1";
          }

          // Override for active pad trigger state
          if (pad.isPlaying) {
            padBaseColor = activeGlow;
            padBorderColor = "#FFFFFF";
          }

          // --- Draw 3D solid faces ---
          // 1. Bottom Shadow / Console border
          ctx.lineWidth = 1;

          // 2. Extrusion sides (left, right, front)
          // Draw front face
          ctx.fillStyle = pad.isPlaying ? activeGlow : "rgba(20, 18, 28, 0.8)";
          ctx.beginPath();
          ctx.moveTo(sTop3.sx, sTop3.sy);
          ctx.lineTo(sTop2.sx, sTop2.sy);
          ctx.lineTo(sBot2.sx, sBot2.sy);
          ctx.lineTo(sBot3.sx, sBot3.sy);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = padBorderColor;
          ctx.stroke();

          // Draw right face
          ctx.beginPath();
          ctx.moveTo(sTop1.sx, sTop1.sy);
          ctx.lineTo(sTop2.sx, sTop2.sy);
          ctx.lineTo(sBot2.sx, sBot2.sy);
          ctx.lineTo(sBot1.sx, sBot1.sy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // 3. Top Face (main tap button)
          ctx.fillStyle = padBaseColor;
          ctx.beginPath();
          ctx.moveTo(sTop0.sx, sTop0.sy);
          ctx.lineTo(sTop1.sx, sTop1.sy);
          ctx.lineTo(sTop2.sx, sTop2.sy);
          ctx.lineTo(sTop3.sx, sTop3.sy);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = pad.isPlaying ? "#FFFFFF" : padBorderColor;
          ctx.lineWidth = pad.isPlaying ? 2.5 : 1;
          ctx.stroke();

          // Draw short labels on the pads
          ctx.fillStyle = pad.isPlaying ? "#000000" : "rgba(255, 255, 255, 0.4)";
          ctx.font = "bold 8px Inter";
          ctx.textAlign = "center";
          ctx.fillText(pad.label, sCenterX, sCenterY + 3);

          // Add pulsing ripples when played
          if (pad.isPlaying) {
            ctx.strokeStyle = activeGlow;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(sCenterX, sCenterY, padWidth * (sTop0.scale * 1.5), 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      });

      // --- Draw 3D Audio Stem Nodes (Mixing Spheres) ---
      // These float in 3D Space and can be dragged around by the user.
      stems.forEach((stem) => {
        // Adjust pulse amplitude based on workstation play state
        const speedFactor = isPlaying ? 1 + Math.random() * 0.15 : 0;
        stem.pulseAmp += (speedFactor - stem.pulseAmp) * 0.1;

        // Shift wave history for equalizer ribbon display
        if (isPlaying && frameCount % 3 === 0 && !stem.muted) {
          stem.waveHistory.shift();
          const ampVal = Math.random() * (stem.y + 10) * 0.25;
          stem.waveHistory.push(ampVal);
        } else if (!isPlaying) {
          stem.waveHistory.fill(0);
        }

        // Apply physical orbital boundary restraints to positions
        const distance3D = Math.sqrt(stem.x * stem.x + stem.z * stem.z);

        const stemPos3D = { x: stem.x, y: stem.y, z: stem.z };
        const proj = project(stemPos3D, cam.yaw, cam.pitch, cam, width, height);

        if (proj.depth > 10) {
          const isSelected = selectedStemId === stem.id;
          const isHovered = hoveredElement?.type === "stem" && hoveredElement.id === stem.id;
          
          const baseSize = 9;
          const pulsingSize = baseSize + Math.sin(frameCount * 0.15) * (stem.pulseAmp * 2);
          const size = Math.max(4, pulsingSize * (proj.scale * 0.45));

          // Register screen position for mouse interactions
          projectedItemsRef.current.stems.push({
            id: stem.id,
            sx: proj.sx,
            sy: proj.sy,
            size: size * 1.8
          });

          // Draw ground anchor connection guideline
          if (showGuides) {
            const anchorProj = project({ x: stem.x, y: -45, z: stem.z }, cam.yaw, cam.pitch, cam, width, height);
            ctx.strokeStyle = stem.muted ? "rgba(255,255,255,0.06)" : `rgba(255, 255, 255, 0.1)`;
            ctx.lineWidth = 1;
            ctx.setLineDash([2, 4]);
            ctx.beginPath();
            ctx.moveTo(anchorProj.sx, anchorProj.sy);
            ctx.lineTo(proj.sx, proj.sy);
            ctx.stroke();
            ctx.setLineDash([]);

            // Small circular ground shadow
            ctx.fillStyle = stem.muted ? "rgba(255,255,255,0.03)" : `${stem.color}15`;
            ctx.beginPath();
            ctx.arc(anchorProj.sx, anchorProj.sy, size * 0.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = stem.muted ? "rgba(255,255,255,0.06)" : `${stem.color}40`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }

          // Draw the beautiful 3D shaded sphere using canvas radial gradients
          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, size, 0, Math.PI * 2);

          let fillGrad = ctx.createRadialGradient(
            proj.sx - size * 0.3,
            proj.sy - size * 0.3,
            0,
            proj.sx,
            proj.sy,
            size
          );

          if (stem.muted) {
            fillGrad.addColorStop(0, "#4a4a4a");
            fillGrad.addColorStop(0.3, "#2a2a2a");
            fillGrad.addColorStop(1, "#111111");
          } else {
            fillGrad.addColorStop(0, "#FFFFFF");
            fillGrad.addColorStop(0.2, stem.color);
            fillGrad.addColorStop(0.8, `${stem.color}dd`);
            fillGrad.addColorStop(1, "rgba(0,0,0,0.85)");
          }

          ctx.fillStyle = fillGrad;
          ctx.fill();

          // Highlight / Selection rings
          if (isSelected || isHovered) {
            ctx.strokeStyle = isSelected ? "#FFFFFF" : "rgba(255, 255, 255, 0.4)";
            ctx.lineWidth = isSelected ? 2 : 1;
            ctx.beginPath();
            ctx.arc(proj.sx, proj.sy, size * 1.5, 0, Math.PI * 2);
            ctx.stroke();

            // Holographic HUD parameters billboard around selected node
            if (isSelected) {
              ctx.fillStyle = "rgba(13, 11, 21, 0.85)";
              ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
              ctx.lineWidth = 1;
              
              const hudW = 90;
              const hudH = 50;
              const hudX = proj.sx + size * 1.8;
              const hudY = proj.sy - hudH / 2;

              // Draw card background
              ctx.beginPath();
              ctx.roundRect(hudX, hudY, hudW, hudH, 8);
              ctx.fill();
              ctx.stroke();

              // Display node specifications
              ctx.fillStyle = "#FFFFFF";
              ctx.font = "bold 9px Space Grotesk";
              ctx.textAlign = "left";
              ctx.fillText(stem.name, hudX + 8, hudY + 12);

              ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
              ctx.font = "7px Inter";
              ctx.fillText(`GAIN: ${Math.round(stem.y + 40)}%`, hudX + 8, hudY + 24);
              ctx.fillText(`PAN: ${Math.round(stem.x)}`, hudX + 8, hudY + 33);
              ctx.fillText(`DEPTH: ${Math.round(stem.z)}`, hudX + 8, hudY + 42);

              // Draw tiny indicator bars
              ctx.fillStyle = stem.color;
              ctx.fillRect(hudX + 50, hudY + 19, (stem.y + 40) * 0.3, 4);
              ctx.fillRect(hudX + 50, hudY + 28, Math.abs(stem.x) * 0.3, 4);
              ctx.fillRect(hudX + 50, hudY + 37, Math.abs(stem.z) * 0.3, 4);
            }
          }

          // Draw stem category indicator text
          ctx.fillStyle = isSelected ? "#FFFFFF" : "rgba(255, 255, 255, 0.5)";
          ctx.font = "bold 8px Space Grotesk";
          ctx.textAlign = "center";
          ctx.fillText(stem.name, proj.sx, proj.sy + size + 11);

          // Render active audio spectrum ring around stem node
          if (!stem.muted && isPlaying) {
            ctx.strokeStyle = `${stem.color}33`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(proj.sx, proj.sy, size * 2.2, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      });

      // --- Draw Scene HUD Overlays (Visual Aids) ---
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(255,255,255,0.2)";
      ctx.font = "bold 9px Space Grotesk";
      ctx.fillText("3D CO-ORDINATE ENGINE: OK", 20, 25);
      ctx.fillText(`CAMERA [YAW: ${cam.yaw.toFixed(2)} | PITCH: ${cam.pitch.toFixed(2)}]`, 20, 38);

      requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [stems, performancePads, sequencerRows, activeStep, isPlaying, bpm, showGuides, particlesEnabled, isAutoOrbit, hoveredElement, selectedStemId]);

  // --- Mouse Interactions ---
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const mouseState = mouseStateRef.current;
    mouseState.isMouseDown = true;
    mouseState.startX = mouseX;
    mouseState.startY = mouseY;
    mouseState.lastX = mouseX;
    mouseState.lastY = mouseY;

    // Hit-test order: Stems -> SeqSteps -> Pads
    // 1. Check Stems
    let clickedStemId: string | null = null;
    projectedItemsRef.current.stems.forEach(s => {
      const dist = Math.hypot(mouseX - s.sx, mouseY - s.sy);
      if (dist < s.size) {
        clickedStemId = s.id;
      }
    });

    if (clickedStemId) {
      setSelectedStemId(clickedStemId);
      mouseState.draggedStemId = clickedStemId;
      setNotification(`Selected Stem: ${stems.find(s => s.id === clickedStemId)?.name}`);
      return;
    }

    // 2. Check Sequencer Steps
    let clickedStep: { rowId: string; stepIdx: number } | null = null;
    projectedItemsRef.current.seqSteps.forEach(s => {
      const dist = Math.hypot(mouseX - s.sx, mouseY - s.sy);
      if (dist < s.size) {
        clickedStep = { rowId: s.rowId, stepIdx: s.stepIdx };
      }
    });

    if (clickedStep) {
      const step: { rowId: string; stepIdx: number } = clickedStep;
      toggleSequencerStep(step.rowId, step.stepIdx);
      triggerBurst(mouseX, mouseY, 50, "#8C66FF", 5);
      return;
    }

    // 3. Check Drum Pads
    let clickedPadId: string | null = null;
    projectedItemsRef.current.pads.forEach(p => {
      const dist = Math.hypot(mouseX - p.sx, mouseY - p.sy);
      if (dist < p.size) {
        clickedPadId = p.id;
      }
    });

    if (clickedPadId) {
      handleTriggerPad3D(clickedPadId);
      return;
    }

    // Clicked in empty space -> Deselect stem
    setSelectedStemId(null);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const mouseState = mouseStateRef.current;
    const cam = cameraRef.current;

    // Hover State Hit-Testing
    let foundHover = false;
    
    // Check Stems
    projectedItemsRef.current.stems.forEach(s => {
      const dist = Math.hypot(mouseX - s.sx, mouseY - s.sy);
      if (dist < s.size && !foundHover) {
        setHoveredElement({ type: "stem", id: s.id });
        foundHover = true;
      }
    });

    // Check Pads
    if (!foundHover) {
      projectedItemsRef.current.pads.forEach(p => {
        const dist = Math.hypot(mouseX - p.sx, mouseY - p.sy);
        if (dist < p.size && !foundHover) {
          setHoveredElement({ type: "pad", id: p.id });
          foundHover = true;
        }
      });
    }

    // Check Steps
    if (!foundHover) {
      projectedItemsRef.current.seqSteps.forEach(s => {
        const dist = Math.hypot(mouseX - s.sx, mouseY - s.sy);
        if (dist < s.size && !foundHover) {
          setHoveredElement({ type: "step", id: s.rowId, extra: s.stepIdx });
          foundHover = true;
        }
      });
    }

    if (!foundHover) {
      setHoveredElement(null);
    }

    // Drag-to-Orbit vs Drag Node
    if (mouseState.isMouseDown) {
      const dx = mouseX - mouseState.lastX;
      const dy = mouseY - mouseState.lastY;

      if (mouseState.draggedStemId) {
        // Dragging stem sphere -> Update coordinates in Y plane
        setStems(prev => prev.map(s => {
          if (s.id === mouseState.draggedStemId) {
            // Screen X drag maps to stem X axis (Pan)
            // Screen Y drag maps to stem Y axis (Volume) or stem Z (reverb depth)
            // Map X axis panning bounds (-80 to 80)
            const nextX = Math.max(-80, Math.min(80, s.x + dx * 0.4));
            // Map Y axis volume gain bounds (-40 to 60)
            const nextY = Math.max(-45, Math.min(60, s.y - dy * 0.4));

            return {
              ...s,
              x: nextX,
              y: nextY
            };
          }
          return s;
        }));
      } else {
        // Rotate camera around center orbit
        cam.targetYaw += dx * 0.007;
        cam.targetPitch -= dy * 0.007;
      }

      mouseState.lastX = mouseX;
      mouseState.lastY = mouseY;
    }
  };

  const handleMouseUp = () => {
    mouseStateRef.current.isMouseDown = false;
    mouseStateRef.current.draggedStemId = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const cam = cameraRef.current;
    cam.targetZoom = Math.max(0.6, Math.min(2.5, cam.zoom - e.deltaY * 0.001));
  };

  const resetCamera = () => {
    const cam = cameraRef.current;
    cam.targetYaw = 0.5;
    cam.targetPitch = 0.45;
    cam.targetZoom = 1.3;
    setNotification("Perspective Recalibrated.");
  };

  // Preset Panning positions
  const applyPreset = (preset: "mono" | "orbital" | "wide" | "staged") => {
    if (preset === "mono") {
      setStems(prev => prev.map((s, idx) => ({ ...s, x: 0, y: 15, z: 0 })));
      setNotification("Preset: Holographic Mono Stack.");
    } else if (preset === "orbital") {
      setStems(prev => prev.map((s, idx) => {
        const angle = (idx / prev.length) * Math.PI * 2;
        return { ...s, x: Math.cos(angle) * 60, y: 15, z: Math.sin(angle) * 60 };
      }));
      setNotification("Preset: Solar Orbit Mix.");
    } else if (preset === "wide") {
      const panVals = [-70, 70, -35, 35];
      setStems(prev => prev.map((s, idx) => ({ ...s, x: panVals[idx % 4], y: 15, z: idx % 2 ? 40 : -40 })));
      setNotification("Preset: Ultra-Wide Stereo Stage.");
    } else {
      // staged
      setStems(prev => prev.map((s, idx) => ({ ...s, x: (idx - 1.5) * 40, y: 35 - idx * 10, z: (idx - 1.5) * 15 })));
      setNotification("Preset: Pro-Theater Stage.");
    }
  };

  // Find currently selected stem details
  const activeStemDetails = useMemo(() => {
    return stems.find(s => s.id === selectedStemId) || null;
  }, [stems, selectedStemId]);

  return (
    <div className="flex flex-col xl:flex-row h-full gap-8 animate-in fade-in duration-500 pb-20">
      
      {/* 3D Main Scene Container */}
      <div className="flex-1 flex flex-col min-h-[500px] xl:min-h-[700px] bg-black/40 rounded-[2.5rem] border border-white/5 relative overflow-hidden shadow-3xl">
        
        {/* Dynamic Canvas element */}
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
          className="w-full flex-1 cursor-grab active:cursor-grabbing outline-none block"
        />

        {/* Floating Top Header Overlay Controls */}
        <div className="absolute top-6 left-6 right-6 flex flex-wrap justify-between items-center gap-4 pointer-events-none">
          <div className="flex items-center gap-4 bg-black/80 border border-white/15 px-6 py-3 rounded-full pointer-events-auto shadow-2xl backdrop-blur-md">
            <Orbit className="text-primary w-5 h-5 animate-spin-slow" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase text-zinc-500 leading-none">Spatializer Engine</span>
              <span className="text-[14px] font-bold tracking-tight italic font-headline text-white mt-1">QUANTUM SPACE LAB</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pointer-events-auto">
            {/* Quick Presets Menu */}
            <div className="flex bg-black/80 border border-white/10 p-1 rounded-full shadow-2xl backdrop-blur-md">
              <button 
                onClick={() => applyPreset("mono")}
                className="px-4 py-2 text-[8px] font-black uppercase text-zinc-400 hover:text-white rounded-full transition-all"
              >
                Mono
              </button>
              <button 
                onClick={() => applyPreset("orbital")}
                className="px-4 py-2 text-[8px] font-black uppercase text-zinc-400 hover:text-white rounded-full transition-all"
              >
                Orbit
              </button>
              <button 
                onClick={() => applyPreset("wide")}
                className="px-4 py-2 text-[8px] font-black uppercase text-zinc-400 hover:text-white rounded-full transition-all"
              >
                Stereo
              </button>
              <button 
                onClick={() => applyPreset("staged")}
                className="px-4 py-2 text-[8px] font-black uppercase text-zinc-400 hover:text-white rounded-full transition-all"
              >
                Theater
              </button>
            </div>
          </div>
        </div>

        {/* Floating Bottom Overlays */}
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end gap-6 pointer-events-none">
          <div className="flex flex-col gap-2 max-w-[280px]">
            <AnimatePresence mode="wait">
              {notification && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-primary/95 text-black font-black text-[9px] uppercase tracking-widest px-4 py-2 rounded-xl flex items-center gap-2 shadow-glow pointer-events-auto border border-primary/20"
                >
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  <span>{notification}</span>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Legend guide info */}
            <div className="bg-black/80 border border-white/10 px-5 py-4 rounded-[1.5rem] pointer-events-auto backdrop-blur-md shadow-2xl space-y-2">
              <div className="flex items-center gap-2 text-white">
                <Info className="w-3.5 h-3.5 text-accent" />
                <span className="text-[10px] font-black uppercase tracking-wider">Interface controls</span>
              </div>
              <p className="text-[8px] text-zinc-400 leading-relaxed">
                Drag empty space to **rotate camera**. Scroll to **zoom**. Click and drag stem nodes to control **volume** (Y) and **panning** (X). Click 3D pads or helix steps to trigger sound events!
              </p>
            </div>
          </div>

          {/* Floating Action HUD Controls */}
          <div className="flex gap-2 bg-black/80 border border-white/10 p-2 rounded-full pointer-events-auto shadow-2xl backdrop-blur-md">
            <button
              onClick={() => setShowGuides(!showGuides)}
              className={cn(
                "p-3 rounded-full hover:bg-white/10 transition-all tooltip",
                showGuides ? "text-primary bg-primary/10 border border-primary/10" : "text-zinc-500"
              )}
              title="Toggle Guides & Orbits"
            >
              <Compass className="w-4 h-4" />
            </button>
            <button
              onClick={() => setParticlesEnabled(!particlesEnabled)}
              className={cn(
                "p-3 rounded-full hover:bg-white/10 transition-all",
                particlesEnabled ? "text-accent bg-accent/10 border border-accent/10" : "text-zinc-500"
              )}
              title="Toggle Particles"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsAutoOrbit(!isAutoOrbit)}
              className={cn(
                "p-3 rounded-full hover:bg-white/10 transition-all",
                isAutoOrbit ? "text-emerald-400 bg-emerald-400/10 border border-emerald-400/10" : "text-zinc-500"
              )}
              title="Toggle Auto Camera Rotation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={resetCamera}
              className="p-3 rounded-full hover:bg-white/10 transition-all text-white/70"
              title="Reset Camera Angle"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Side HUD Configuration Panels */}
      <div className="w-full xl:w-[420px] flex flex-col gap-6">
        
        {/* Playback & Real-time Engine Control Block */}
        <div className="bg-black/40 border border-white/5 rounded-[2.5rem] p-6 shadow-2xl backdrop-blur-md space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
              <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-white">Neural Hub sync</h4>
            </div>
            <div className="text-[10px] font-mono text-primary font-black bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
              {bpm} BPM
            </div>
          </div>

          <div className="flex items-center gap-4 bg-black/60 p-4 rounded-3xl border border-white/5">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={cn(
                "p-5 rounded-2xl flex items-center justify-center transition-all",
                isPlaying 
                  ? "bg-primary text-black shadow-glow hover:bg-primary/95" 
                  : "bg-zinc-800 text-zinc-400 hover:text-white"
              )}
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-black" /> : <Play className="w-6 h-6 fill-zinc-400 hover:fill-white" />}
            </button>
            
            <div className="flex-1 space-y-1">
              <div className="text-[9px] font-black uppercase text-zinc-500 leading-none">Global Engine Playstate</div>
              <div className="text-md font-bold tracking-tight text-white uppercase italic">
                {isPlaying ? "COSMIC CLOCK SYNCED" : "Holographic Idle"}
              </div>
              <div className="text-[8px] text-zinc-400 font-mono">
                {isPlaying ? `PLAYHEAD CURRENT: STEP ${activeStep + 1}/16` : "Playhead Locked · Standby"}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Node Details Controller */}
        <AnimatePresence mode="wait">
          {activeStemDetails ? (
            <motion.div
              key="selected-hud"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              className="bg-black/40 border border-white/10 rounded-[2.5rem] p-6 shadow-2xl backdrop-blur-md space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: activeStemDetails.color }} />
                  <span className="text-[12px] font-black uppercase tracking-[0.2em] text-white">{activeStemDetails.name}</span>
                </div>
                <button 
                  onClick={() => setSelectedStemId(null)} 
                  className="text-zinc-500 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Node Specifications */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                    <span className="text-[8px] font-black uppercase text-zinc-500">Node Type</span>
                    <div className="text-[12px] font-bold text-white uppercase mt-1 tracking-tight">{activeStemDetails.type}</div>
                  </div>
                  <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                    <span className="text-[8px] font-black uppercase text-zinc-500">3D Position</span>
                    <div className="text-[10px] font-mono text-accent font-black mt-1">
                      X:{Math.round(activeStemDetails.x)} Y:{Math.round(activeStemDetails.y)}
                    </div>
                  </div>
                </div>

                {/* Mixing Dials */}
                <div className="space-y-4 bg-black/40 p-4 rounded-3xl border border-white/5">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] uppercase font-black tracking-wider text-zinc-400">
                      <span>Neural Gain (Volume)</span>
                      <span className="text-white">{Math.round(activeStemDetails.y + 45)}%</span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <Volume2 className="w-4 h-4 text-zinc-500" />
                      <input
                        type="range"
                        min="-45"
                        max="60"
                        value={activeStemDetails.y}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setStems(stems.map(s => s.id === activeStemDetails.id ? { ...s, y: val } : s));
                        }}
                        className="flex-1 accent-primary h-1 bg-zinc-800 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] uppercase font-black tracking-wider text-zinc-400">
                      <span>Spatial Pan (Left / Right)</span>
                      <span className="text-white">
                        {Math.round(activeStemDetails.x) === 0 
                          ? "CENTER" 
                          : Math.round(activeStemDetails.x) > 0 
                            ? `L ${Math.round(activeStemDetails.x)}` 
                            : `R ${Math.abs(Math.round(activeStemDetails.x))}`}
                      </span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <SlidersHorizontal className="w-4 h-4 text-zinc-500" />
                      <input
                        type="range"
                        min="-80"
                        max="80"
                        value={activeStemDetails.x}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setStems(stems.map(s => s.id === activeStemDetails.id ? { ...s, x: val } : s));
                        }}
                        className="flex-1 accent-accent h-1 bg-zinc-800 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Solo / Mute Actions */}
                <div className="flex gap-4">
                  <button
                    onClick={() => toggleMute(activeStemDetails.id)}
                    className={cn(
                      "flex-1 py-4 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border",
                      activeStemDetails.muted 
                        ? "bg-red-500/10 border-red-500/30 text-red-400 shadow-glow-red" 
                        : "bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white"
                    )}
                  >
                    MUTE {activeStemDetails.muted ? "ON" : "OFF"}
                  </button>
                  <button
                    onClick={() => toggleSolo(activeStemDetails.id)}
                    className={cn(
                      "flex-1 py-4 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border",
                      activeStemDetails.soloed 
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-400 shadow-glow-amber" 
                        : "bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white"
                    )}
                  >
                    SOLO {activeStemDetails.soloed ? "ON" : "OFF"}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="fallback-hud"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-black/40 border border-white/5 rounded-[2.5rem] p-6 shadow-2xl backdrop-blur-md flex flex-col justify-center items-center text-center p-8 min-h-[220px]"
            >
              <Disc className="w-10 h-10 text-zinc-600 animate-spin-slow mb-4" />
              <h5 className="text-[11px] font-black uppercase tracking-widest text-zinc-300">Deselected Soundstage</h5>
              <p className="text-[10px] text-zinc-500 max-w-[240px] mt-2">
                Click a floating 3D stem sphere node to project holographic controls and customize mixing attributes in real-time.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Matrix Pads Quick Monitor */}
        <div className="bg-black/40 border border-white/5 rounded-[2.5rem] p-6 shadow-2xl backdrop-blur-md space-y-6 flex-1 flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Grid3X3 className="w-4 h-4 text-accent" />
              <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-white">Quantum triggers</h4>
            </div>
            <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">Live telemetry</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {performancePads.map((p) => (
              <button
                key={p.id}
                onClick={() => handleTriggerPad3D(p.id)}
                className={cn(
                  "aspect-square rounded-xl border flex flex-col items-center justify-center transition-all p-1",
                  p.isPlaying
                    ? "bg-primary text-black border-white shadow-glow"
                    : "bg-white/[0.02] border-white/5 text-zinc-400 hover:border-white/25 hover:bg-white/5"
                )}
              >
                <span className="text-[7px] font-mono font-bold leading-none">{p.label.substring(0, 5)}</span>
                <span className="text-[6px] text-zinc-500 font-mono leading-none mt-1">{p.triggerCount > 0 ? p.triggerCount : ""}</span>
              </button>
            ))}
          </div>

          {/* Quick MIDI info */}
          <div className="mt-auto bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center gap-4">
            <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
            <div className="flex-1">
              <div className="text-[8px] font-black uppercase text-zinc-500">Integrated Hardware Clock</div>
              <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-tight leading-none mt-0.5">
                ACTIVE & LISTENING
              </div>
            </div>
            <span className="text-[8px] font-mono text-zinc-600 font-bold">CH. 1</span>
          </div>
        </div>

      </div>
    </div>
  );
}
