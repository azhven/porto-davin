"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type HoverTargetKind = "default" | "card" | "interactive";

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerPosRef = useRef({ x: -1000, y: -1000, active: false });
  const hoverKindRef = useRef<HoverTargetKind>("default");

  const [hoverKind, setHoverKind] = useState<HoverTargetKind>("default");
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const cursorOpacity = useMotionValue(0);

  const frameX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.3 });
  const frameY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.3 });

  // Interactive cursor reticle tracking (fine pointers only, zero re-renders on pointermove)
  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handlePointerMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      if (cursorOpacity.get() !== 1) {
        cursorOpacity.set(1);
      }
      pointerPosRef.current.x = event.clientX;
      pointerPosRef.current.y = event.clientY;
      pointerPosRef.current.active = true;
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      let nextKind: HoverTargetKind = "default";

      if (target) {
        if (
          target.closest(
            'a, button, input, select, textarea, [role="button"], [tabindex]',
          )
        ) {
          nextKind = "interactive";
        } else if (target.closest("article")) {
          nextKind = "card";
        }
      }

      if (nextKind !== hoverKindRef.current) {
        hoverKindRef.current = nextKind;
        setHoverKind(nextKind);
      }
    };

    const handlePointerDown = () => setPressed(true);
    const handlePointerUp = () => setPressed(false);
    const handleMouseLeave = () => {
      cursorOpacity.set(0);
      pointerPosRef.current.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerover", handlePointerOver, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [rawX, rawY, cursorOpacity]);

  // Procedural monochrome flow-contour canvas shader (30fps throttled, paused on scroll & hidden tab)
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
    let isScrolling = false;
    let scrollTimer = 0;

    const resize = () => {
      // DPR 1 is visually identical for thin translucent lines and cuts fill cost ~55%
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const LINE_COUNT = 10;
    const STEP_X = 32;
    const INTERACT_RADIUS = 200;
    const INTERACT_RADIUS_SQ = INTERACT_RADIUS * INTERACT_RADIUS;
    const FRAME_INTERVAL = 1000 / 30;

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const { x: mx, y: my, active } = pointerPosRef.current;

      for (let i = 0; i < LINE_COUNT; i++) {
        const ratio = i / (LINE_COUNT - 1);
        const baseY = height * (0.08 + ratio * 0.84);
        const phase = i * 0.62;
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
            if (distSq < INTERACT_RADIUS_SQ) {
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
    let lastDrawTimestamp = 0;

    const renderLoop = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      if (!isScrolling && now - lastDrawTimestamp >= FRAME_INTERVAL) {
        const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
        time += dt;
        drawFrame(time);
        lastDrawTimestamp = now;
      }
      lastTimestamp = now;
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const startLoop = () => {
      if (!rafId && !document.hidden) {
        lastTimestamp = performance.now();
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    const handleScroll = () => {
      isScrolling = true;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
      }, 120);
    };

    drawFrame(0);
    startLoop();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(scrollTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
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
          opacity: cursorOpacity,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: frameScale,
          rotate: frameRotate,
        }}
        transition={{
          scale: { type: "spring", stiffness: 380, damping: 28 },
          rotate: { type: "spring", stiffness: 320, damping: 26 },
        }}
        className="absolute left-0 top-0 hidden h-6 w-6 items-center justify-center rounded-[2px] border border-neutral-900/80 shadow-[0_0_0_1px_rgba(255,255,255,0.75)] lg:flex"
      >
        <span className="h-1.5 w-1.5 rounded-[1px] bg-neutral-900 shadow-[0_0_0_1px_rgba(255,255,255,0.85)]" />
      </motion.div>
    </div>
  );
}
