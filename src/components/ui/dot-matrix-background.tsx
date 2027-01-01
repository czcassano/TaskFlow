"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";

interface DotMatrixBackgroundProps {
  /** The content to render on top of the background */
  children?: React.ReactNode;
  /** Custom class for the container */
  className?: string;
  /** Base size of each dot in pixels */
  dotSize?: number;
  /** Space between dots in pixels */
  spacing?: number;
  /** Background color between dots (the dark part) */
  backgroundColor?: string;
  /** Colors for the animated glowing orbs */
  glowColors?: string[];
  /** Animation speed in seconds */
  animationSpeed?: number;
}

export function DotMatrixBackground({
  children,
  className,
  dotSize = 2,
  spacing = 10,
  backgroundColor = "#000000",
  glowColors = [
    "rgba(124, 107, 241, 0.4)", // ion-400
    "rgba(255, 255, 255, 0.5)", // white
    "rgba(124, 107, 241, 0.3)", // ion-400
  ],
  animationSpeed = 15,
}: DotMatrixBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000, active: false });
  const [isHovering, setIsHovering] = useState(false);

  // Smooth mouse interpolation target
  const targetMouse = useRef({ x: -1000, y: -1000, active: false });

  // Handle Mouse Events
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      targetMouse.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };

      // Update gradient orb (using percentage for CSS)
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
        active: true,
      });
    };

    const handleMouseLeave = () => {
      targetMouse.current.active = false;
      setIsHovering(false);
      setMousePos((prev) => ({ ...prev, active: false }));
    };

    const handleMouseEnter = () => {
      setIsHovering(true);
    };

    const el = containerRef.current;
    if (el) {
      el.addEventListener("mousemove", handleMouseMove);
      el.addEventListener("mouseleave", handleMouseLeave);
      el.addEventListener("mouseenter", handleMouseEnter);
    }

    return () => {
      if (el) {
        el.removeEventListener("mousemove", handleMouseMove);
        el.removeEventListener("mouseleave", handleMouseLeave);
        el.removeEventListener("mouseenter", handleMouseEnter);
      }
    };
  }, []);

  // Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let currentMouse = { x: -1000, y: -1000 };

    const render = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      // Resize if needed
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
      }

      // Smooth mouse movement (lerp)
      if (targetMouse.current.active) {
        currentMouse.x += (targetMouse.current.x - currentMouse.x) * 0.15;
        currentMouse.y += (targetMouse.current.y - currentMouse.y) * 0.15;
      } else {
        // Move off-screen slowly if inactive
        currentMouse.x += (-1000 - currentMouse.x) * 0.1;
        currentMouse.y += (-1000 - currentMouse.y) * 0.1;
      }

      // 1. Draw solid background
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, rect.width, rect.height);

      // 2. Erase dots to reveal the glowing CSS layer behind the canvas
      ctx.globalCompositeOperation = "destination-out";

      const effectRadius = 160;

      for (let x = 0; x < rect.width; x += spacing) {
        for (let y = 0; y < rect.height; y += spacing) {
          let currentDotSize = dotSize;
          let drawX = x;
          let drawY = y;

          if (targetMouse.current.active || currentMouse.x > -500) {
            const dx = x - currentMouse.x;
            const dy = y - currentMouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < effectRadius && dist > 0) {
              const factor = 1 - dist / effectRadius;

              // Easing for size (peaks at center)
              const sizeFactor = factor * factor;
              currentDotSize += sizeFactor * (dotSize * 2.5);

              // Easing for displacement (0 at center, peaks halfway, 0 at edge)
              // This creates a smooth lens/bulge effect without leaving a void in the middle
              const pushFactor = Math.sin((dist / effectRadius) * Math.PI);

              drawX += (dx / dist) * (pushFactor * 8);
              drawY += (dy / dist) * (pushFactor * 8);
            }
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, currentDotSize / 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [dotSize, spacing, backgroundColor]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full h-full overflow-hidden", className)}
      style={{ backgroundColor }}
    >
      {/* Animated glowing orbs (Behind the canvas) */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-50 mix-blend-screen"
          style={{
            background: `radial-gradient(circle at 20% 30%, ${glowColors[0]} 0%, transparent 40%),
                         radial-gradient(circle at 80% 70%, ${glowColors[1]} 0%, transparent 40%),
                         radial-gradient(circle at 50% 50%, ${glowColors[2]} 0%, transparent 60%)`,
            animation: `pulse-slow ${animationSpeed}s infinite alternate`,
          }}
        />

        {/* Mouse follow orb */}
        <div
          className="absolute inset-0 opacity-60 mix-blend-screen transition-opacity duration-500"
          style={{
            opacity: isHovering ? 0.8 : 0,
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.5) 0%, transparent 35%)`,
          }}
        />
      </div>

      {/* The Dynamic Canvas Mask Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 pointer-events-none w-full h-full"
      />

      {/* Content */}
      <div className="relative z-20 w-full h-full">
        {children}
      </div>

      {/* Add a global keyframe for slow pulsing if it doesn't exist */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-slow {
          0% { transform: scale(1) translate(0, 0); opacity: 0.5; }
          33% { transform: scale(1.1) translate(2%, 2%); opacity: 0.7; }
          66% { transform: scale(0.9) translate(-2%, 5%); opacity: 0.6; }
          100% { transform: scale(1.05) translate(1%, -2%); opacity: 0.5; }
        }
      `}} />
    </div>
  );
}
