"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Cpu, Database } from "lucide-react";
import { TechLogo } from "@/components/global/TechLogo";
import { cn } from "@/lib/cn";

interface InteractiveHeroPortraitProps {
  src?: string;
  name: string;
  wordmark: string;
}

interface OrbitNode {
  id: string;
  label: string;
  detail: string;
  positionClass: string;
  kind: "python" | "iot" | "typescript" | "data";
}

const ORBIT_NODES: OrbitNode[] = [
  {
    id: "ai",
    label: "AI / ML",
    detail: "Applied Machine Learning & Python Workflows",
    positionClass: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
    kind: "python",
  },
  {
    id: "iot",
    label: "IoT",
    detail: "ESP32-S3, Embedded C++ & MQTT Telemetry",
    positionClass: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
    kind: "iot",
  },
  {
    id: "web",
    label: "Web",
    detail: "Next.js, TypeScript & Modern UI Architecture",
    positionClass: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
    kind: "typescript",
  },
  {
    id: "data",
    label: "Data",
    detail: "Relational Databases, SQL & Data Analytics",
    positionClass: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
    kind: "data",
  },
];

function OrbitNodeIcon({ kind }: { kind: OrbitNode["kind"] }) {
  switch (kind) {
    case "python":
      return <TechLogo name="Python" className="h-4 w-4" />;
    case "typescript":
      return <TechLogo name="TypeScript" className="h-4 w-4" />;
    case "iot":
      return <Cpu className="h-4 w-4" aria-hidden="true" />;
    case "data":
      return <Database className="h-4 w-4" aria-hidden="true" />;
  }
}

export function InteractiveHeroPortrait({
  src,
  name,
  wordmark,
}: InteractiveHeroPortraitProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [portraitHovered, setPortraitHovered] = useState(false);
  const [colorLocked, setColorLocked] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const ringShiftX = useMotionValue(0);
  const ringShiftY = useMotionValue(0);

  const smoothTiltX = useSpring(tiltX, { stiffness: 200, damping: 22 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 200, damping: 22 });
  const smoothRingX = useSpring(ringShiftX, { stiffness: 150, damping: 24 });
  const smoothRingY = useSpring(ringShiftY, { stiffness: 150, damping: 24 });

  const handleStageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(relX * 14);
    tiltX.set(-relY * 14);
    ringShiftX.set(relX * 14);
    ringShiftY.set(relY * 14);
  };

  const handleStageMouseLeave = () => {
    setPortraitHovered(false);
    setHoveredNodeId(null);
    tiltX.set(0);
    tiltY.set(0);
    ringShiftX.set(0);
    ringShiftY.set(0);
  };

  const activeNodeId = hoveredNodeId ?? selectedNodeId;
  const activeNode =
    ORBIT_NODES.find((node) => node.id === activeNodeId) ?? null;
  const isPaused = Boolean(hoveredNodeId || portraitHovered);
  const showColor = colorLocked || portraitHovered || Boolean(activeNode);

  return (
    <div
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      className={cn(
        "relative mx-auto flex flex-col items-center justify-center py-6 sm:py-8",
        isPaused && "orbit-paused",
      )}
    >
      {/* Orbital Stage Container (Compact on mobile so satellites never clip horizontally) */}
      <div className="relative flex h-[236px] w-[236px] items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[430px] lg:w-[430px]">
        {/* Inner Counter-Rotating Dashed Architectural Ring */}
        <motion.div
          style={{ x: smoothRingX, y: smoothRingY }}
          className="pointer-events-none absolute inset-[13%] rounded-full"
          aria-hidden="true"
        >
          <div className="animate-orbit-inner-ccw relative h-full w-full rounded-full border border-dashed border-border-strong/70">
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
            <span className="absolute bottom-[14%] right-[14%] h-2 w-2 rounded-full border border-ink bg-surface" />
            <span className="absolute bottom-[14%] left-[14%] h-1.5 w-1.5 rounded-full bg-ink-muted" />
          </div>
        </motion.div>

        {/* Outer Orbit Ring with 4 Upright Counter-Rotating Interactive Satellites */}
        <motion.div
          style={{ x: smoothRingX, y: smoothRingY }}
          className="absolute inset-[2%] rounded-full"
        >
          <div className="animate-orbit-cw relative h-full w-full rounded-full border border-border-strong/80">
            {ORBIT_NODES.map((node) => {
              const isHighlighted = activeNodeId === node.id;

              return (
                <div
                  key={node.id}
                  className={cn("absolute z-20", node.positionClass)}
                >
                  {/* Counter-rotation keeps the button perfectly upright */}
                  <div className="animate-orbit-ccw">
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId(null)}
                      onFocus={() => setHoveredNodeId(node.id)}
                      onBlur={() => setHoveredNodeId(null)}
                      onClick={() =>
                        setSelectedNodeId((prev) =>
                          prev === node.id ? null : node.id,
                        )
                      }
                      aria-pressed={selectedNodeId === node.id}
                      aria-label={`${node.label}: ${node.detail}`}
                      className={cn(
                        "group flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium shadow-md backdrop-blur-md transition-all duration-200 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[11px]",
                        isHighlighted
                          ? "scale-110 border-ink bg-ink text-ink-inverse shadow-lg"
                          : "border-border-strong bg-surface/95 text-ink hover:scale-110 hover:border-ink hover:bg-ink hover:text-ink-inverse dark:bg-surface-elevated/95",
                      )}
                    >
                      <OrbitNodeIcon kind={node.kind} />
                      <span className="whitespace-nowrap">{node.label}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Center 3D-Tilt Circular Editorial Portrait */}
        <motion.button
          type="button"
          onMouseEnter={() => setPortraitHovered(true)}
          onMouseLeave={() => setPortraitHovered(false)}
          onClick={() => setColorLocked((prev) => !prev)}
          aria-pressed={colorLocked}
          aria-label={`Toggle color on ${name} portrait`}
          style={{
            rotateX: smoothTiltX,
            rotateY: smoothTiltY,
            transformPerspective: 900,
          }}
          whileTap={{ scale: 0.97 }}
          className="group relative z-10 h-[146px] w-[146px] cursor-pointer overflow-hidden rounded-full border-2 border-border-strong bg-surface-secondary shadow-[0_16px_40px_rgba(0,0,0,0.16)] transition-colors hover:border-ink focus-visible:outline-offset-4 sm:h-[236px] sm:w-[236px] lg:h-[268px] lg:w-[268px]"
        >
          {src ? (
            <Image
              src={src}
              alt={`${name} portrait`}
              fill
              priority
              sizes="(max-width: 640px) 200px, 270px"
              className={cn(
                "object-cover object-top transition-all duration-500",
                showColor
                  ? "scale-[1.03] grayscale-0"
                  : "scale-100 grayscale contrast-105",
              )}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-serif text-4xl font-bold text-ink">
              {wordmark}
            </div>
          )}

          {/* Crisp Inner Frame Rim */}
          <span
            className="pointer-events-none absolute inset-2 rounded-full border border-white/25"
            aria-hidden="true"
          />
        </motion.button>
      </div>

      {/* Interactive Status Readout Below the Orbit */}
      <div className="mt-4 flex min-h-[34px] items-center justify-center px-3 text-center">
        <AnimatePresence mode="wait">
          {activeNode ? (
            <motion.p
              key={activeNode.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
              className="rounded-full border border-border-strong bg-surface-elevated px-4 py-1.5 font-mono text-[11px] text-ink shadow-sm"
            >
              <strong className="font-semibold">{activeNode.label}</strong>
              <span className="mx-2 text-ink-muted">—</span>
              <span className="text-ink-secondary">{activeNode.detail}</span>
            </motion.p>
          ) : (
            <motion.p
              key="default-caption"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
            >
              {wordmark} · Hover Orbit Nodes to Inspect
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
