"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

type PatternWavesProps = {
  backgroundColor?: string;
  color?: string;
  /** Radius (in px) of the interactive cursor zone. */
  cursorSize?: number;
  /** Strength of the cursor displacement and highlight, 0–1. */
  cursorStrength?: number;
  fade?: "edges" | "none";
  interactive?: boolean;
  preset?: string;
  className?: string;
  style?: CSSProperties;
};

type PresetConfig = {
  lines: number;
  amplitude: number;
  waveLength1: number;
  waveLength2: number;
  speed1: number;
  speed2: number;
  phaseSpread: number;
  baseAlpha: number;
  highlightAlpha: number;
  displace: number;
  lineWidth: number;
};

const TAU = Math.PI * 2;

const PRESETS: Record<string, PresetConfig> = {
  silk: {
    lines: 28,
    amplitude: 22,
    waveLength1: 440,
    waveLength2: 210,
    speed1: 0.35,
    speed2: -0.5,
    phaseSpread: 0.34,
    baseAlpha: 0.16,
    highlightAlpha: 0.55,
    displace: 30,
    lineWidth: 1,
  },
};

const DEFAULT_PRESET = PRESETS.silk;

const EDGE_MASK =
  "radial-gradient(ellipse 78% 82% at 50% 42%, #000 32%, rgba(0, 0, 0, 0.55) 58%, transparent 82%)";

export default function PatternWaves({
  backgroundColor = "#000000",
  color = "#ffffff",
  cursorSize = 50,
  cursorStrength = 0.6,
  fade = "edges",
  interactive = true,
  preset = "silk",
  className,
  style,
}: PatternWavesProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const highlight = document.createElement("canvas");
    const hctx = highlight.getContext("2d");

    const cfg = PRESETS[preset] ?? DEFAULT_PRESET;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let rafId = 0;
    let running = false;
    let visible = true;
    let lastFrame = 0;
    let elapsed = 0;
    let cursor: { x: number; y: number } | null = null;

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      const lineCount = Math.max(
        10,
        Math.round(cfg.lines * Math.min(1.3, Math.max(0.75, height / 620)))
      );
      const spacing = height / (lineCount + 1);
      const step = 8;
      const radius = Math.max(1, cursorSize * 3);
      const paths: number[][] = [];

      for (let i = 0; i < lineCount; i++) {
        const baseY = spacing * (i + 1);
        const points: number[] = [];

        for (let x = -step; x <= width + step; x += step) {
          let y =
            baseY +
            Math.sin(
              (x / cfg.waveLength1) * TAU +
                time * cfg.speed1 +
                i * cfg.phaseSpread
            ) *
              cfg.amplitude +
            Math.sin(
              (x / cfg.waveLength2) * TAU -
                time * cfg.speed2 +
                i * cfg.phaseSpread * 1.8
            ) *
              (cfg.amplitude * 0.32) +
            Math.sin(
              (x / (cfg.waveLength1 * 0.55)) * TAU +
                time * 0.22 -
                i * 0.18
            ) *
              (cfg.amplitude * 0.16);

          if (interactive && cursor) {
            const dx = x - cursor.x;
            const dy = y - cursor.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius) {
              const falloff = 1 - dist / radius;
              const influence = falloff * falloff * cursorStrength;
              y +=
                influence *
                cfg.displace *
                (Math.sin((dx / radius) * Math.PI + time * 0.9) * 0.75 +
                  Math.sin((dy / radius) * Math.PI + time * 0.6) * 0.35);
            }
          }

          points.push(x, y);
        }

        paths.push(points);
      }

      ctx.lineWidth = cfg.lineWidth;
      ctx.lineCap = "round";
      ctx.strokeStyle = color;

      for (let i = 0; i < paths.length; i++) {
        const pts = paths[i];
        const depth =
          0.75 + 0.25 * Math.sin((i / Math.max(1, paths.length - 1)) * Math.PI);

        ctx.globalAlpha = cfg.baseAlpha * depth;
        ctx.beginPath();
        ctx.moveTo(pts[0], pts[1]);
        for (let k = 2; k < pts.length; k += 2) {
          ctx.lineTo(pts[k], pts[k + 1]);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (interactive && cursor && hctx) {
        hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        hctx.clearRect(0, 0, width, height);
        hctx.lineWidth = cfg.lineWidth + 0.25;
        hctx.lineCap = "round";
        hctx.strokeStyle = color;

        for (let i = 0; i < paths.length; i++) {
          const pts = paths[i];
          let nearCursor = false;

          for (let k = 1; k < pts.length; k += 2) {
            const dx = pts[k - 1] - cursor.x;
            const dy = pts[k] - cursor.y;
            if (dx * dx + dy * dy < radius * radius) {
              nearCursor = true;
              break;
            }
          }
          if (!nearCursor) continue;

          hctx.beginPath();
          hctx.moveTo(pts[0], pts[1]);
          for (let k = 2; k < pts.length; k += 2) {
            hctx.lineTo(pts[k], pts[k + 1]);
          }
          hctx.globalAlpha = cfg.highlightAlpha * cursorStrength;
          hctx.stroke();
        }
        hctx.globalAlpha = 1;

        hctx.globalCompositeOperation = "destination-in";
        const mask = hctx.createRadialGradient(
          cursor.x,
          cursor.y,
          0,
          cursor.x,
          cursor.y,
          radius
        );
        mask.addColorStop(0, "rgba(0, 0, 0, 1)");
        mask.addColorStop(0.55, "rgba(0, 0, 0, 0.65)");
        mask.addColorStop(1, "rgba(0, 0, 0, 0)");
        hctx.fillStyle = mask;
        hctx.fillRect(0, 0, width, height);
        hctx.globalCompositeOperation = "source-over";

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 1;
        ctx.drawImage(highlight, 0, 0);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      highlight.width = canvas.width;
      highlight.height = canvas.height;

      draw(elapsed);
    };

    const tick = (now: number) => {
      if (!running) return;
      if (lastFrame === 0) lastFrame = now;
      const delta = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      elapsed += delta;
      draw(elapsed);
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true;
      lastFrame = 0;
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;

      cursor = inside ? { x, y } : null;
      if (!running) draw(elapsed);
    };

    const clearCursor = () => {
      if (!cursor) return;
      cursor = null;
      if (!running) draw(elapsed);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") clearCursor();
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(root);

    if (interactive) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      window.addEventListener("pointercancel", clearCursor, { passive: true });
      window.addEventListener("blur", clearCursor);
      document.documentElement.addEventListener(
        "pointerleave",
        clearCursor
      );
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerdown", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", clearCursor);
        window.removeEventListener("blur", clearCursor);
        document.documentElement.removeEventListener(
          "pointerleave",
          clearCursor
        );
      }
    };
  }, [
    backgroundColor,
    color,
    cursorSize,
    cursorStrength,
    interactive,
    preset,
  ]);

  const rootStyle: CSSProperties = {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    backgroundColor,
    ...(fade === "edges"
      ? { WebkitMaskImage: EDGE_MASK, maskImage: EDGE_MASK }
      : {}),
    ...style,
  };

  return (
    <div ref={rootRef} className={className} style={rootStyle}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
    </div>
  );
}