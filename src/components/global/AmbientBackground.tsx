"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type HoverTargetKind = "default" | "card" | "interactive";

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerPosRef = useRef({ x: -1000, y: -1000, active: false });

  const [cursorVisible, setCursorVisible] = useState(false);
  const [hoverKind, setHoverKind] = useState<HoverTargetKind>("default");
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  const frameX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.3 });
  const frameY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.3 });

  // Interactive cursor reticle tracking (fine pointers only)
  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handlePointerMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      pointerPosRef.current = {
        x: event.clientX,
        y: event.clientY,
        active: true,
      };
      setCursorVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setHoverKind("default");
        return;
      }

      if (
        target.closest(
          'a, button, input, select, textarea, [role="button"], [tabindex]',
        )
      ) {
        setHoverKind("interactive");
      } else if (target.closest("article")) {
        setHoverKind("card");
      } else {
        setHoverKind("default");
      }
    };

    const handlePointerDown = () => setPressed(true);
    const handlePointerUp = () => setPressed(false);
    const handleMouseLeave = () => {
      setCursorVisible(false);
      pointerPosRef.current.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [rawX, rawY]);

  // Procedural monochrome flow-contour canvas shader
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const LINE_COUNT = 13;
    const STEP_X = 20;
    const INTERACT_RADIUS = 210;

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const { x: mx, y: my, active } = pointerPosRef.current;

      for (let i = 0; i < LINE_COUNT; i++) {
        const ratio = i / (LINE_COUNT - 1);
        const baseY = height * (0.08 + ratio * 0.84);
        const phase = i * 0.55;
        const alpha = 0.065 + Math.sin(ratio * Math.PI) * 0.065;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(130, 130, 130, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;

        for (let x = 0; x <= width + STEP_X; x += STEP_X) {
          const wave1 = Math.sin(x * 0.0032 + t * 0.9 + phase) * 24;
          const wave2 = Math.cos(x * 0.0068 - t * 0.65 + phase * 1.4) * 12;
          const wave3 = Math.sin(x * 0.0014 + t * 0.35 - ratio * 2.2) * 18;
          let y = baseY + wave1 + wave2 + wave3;

          if (active) {
            const dx = x - mx;
            const dy = y - my;
            const distSq = dx * dx + dy * dy;
            if (distSq < INTERACT_RADIUS * INTERACT_RADIUS) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / INTERACT_RADIUS) ** 2;
              const push = (dy >= 0 ? 1 : -1) * force * 38;
              y += push;
            }
          }

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }
    };

    if (reducedMotion) {
      drawFrame(0);
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    let lastTimestamp = performance.now();
    const renderLoop = (now: number) => {
      if (!document.hidden) {
        const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
        time += dt;
        drawFrame(time);
      }
      lastTimestamp = now;
      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const frameScale = pressed
    ? 0.8
    : hoverKind === "interactive"
      ? 1.75
      : hoverKind === "card"
        ? 1.35
        : 1;

  const frameRotate = hoverKind === "interactive" ? 45 : 0;

  return (
    <div
      style={{ contain: "strict" }}
      className="pointer-events-none fixed inset-0 z-[15] overflow-hidden"
      aria-hidden="true"
    >
      {/* Procedural interactive monochrome wave-contour canvas shader */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Sharp dual-contrast monochrome editorial reticle */}
      <motion.div
        style={{
          x: frameX,
          y: frameY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: cursorVisible ? 1 : 0,
          scale: frameScale,
          rotate: frameRotate,
        }}
        transition={{
          opacity: { duration: 0.15 },
          scale: { type: "spring", stiffness: 380, damping: 28 },
          rotate: { type: "spring", stiffness: 320, damping: 26 },
        }}
        className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-[2px] border border-neutral-900/80 shadow-[0_0_0_1px_rgba(255,255,255,0.75)]"
      >
        <span className="h-1.5 w-1.5 rounded-[1px] bg-neutral-900 shadow-[0_0_0_1px_rgba(255,255,255,0.85)]" />
      </motion.div>
    </div>
  );
}
