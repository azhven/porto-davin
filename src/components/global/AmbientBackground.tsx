"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type HoverTargetKind = "default" | "card" | "interactive";

export function AmbientBackground() {
  const [cursorVisible, setCursorVisible] = useState(false);
  const [hoverKind, setHoverKind] = useState<HoverTargetKind>("default");
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  const frameX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.3 });
  const frameY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.3 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handlePointerMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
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
    const handleMouseLeave = () => setCursorVisible(false);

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

  const neutralGridStyle = {
    backgroundImage:
      "linear-gradient(to right, rgba(128, 128, 128, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(128, 128, 128, 0.1) 1px, transparent 1px)",
    backgroundSize: "64px 64px",
  };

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
      {/* Continuous drifting editorial grid */}
      <div
        className="animate-ambient-grid absolute -inset-16 opacity-60"
        style={neutralGridStyle}
      />

      {/* Single lightweight editorial geometric hairline */}
      <div className="animate-ambient-spin absolute left-1/2 top-1/2 h-[34rem] w-[34rem] rounded-full border border-dashed border-neutral-500/20" />

      {/* Sharp dual-contrast monochrome editorial reticle (visible on both light & dark sections) */}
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
