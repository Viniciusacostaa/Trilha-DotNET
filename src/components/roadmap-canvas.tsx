"use client";

import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { roadmap, type RoadmapNode } from "../data/roadmap";
import { CanvasBackground } from "./canvas-background";
import { CARD_HEIGHT, CARD_WIDTH, ConnectorLines, type Position } from "./connector-lines";
import { LiquidGlassCard } from "./liquid-glass-card";
import { Mark } from "./marks";
import type { useCanvasPan } from "./use-canvas-pan";

export const MAP_STEP = 410;
export const MAP_WIDTH = 150 + (roadmap.filter(n => n.kind === "topic").length - 1) * MAP_STEP + CARD_WIDTH + 150;

export const RoadmapCanvas = memo(function RoadmapCanvas({ width, height, mapX, panY, panHandlers, dragging, pannable, completed, onOpen, activePart }: {
  width: number; height: number; mapX: MotionValue<number>; panY: MotionValue<number>; completed: Set<string>;
  panHandlers: ReturnType<typeof useCanvasPan>["handlers"]; dragging: boolean; pannable: boolean;
  onOpen: (node: RoadmapNode) => void; activePart: number;
}) {
  const [bucket, setBucket] = useState(0);
  const currentBucket = useRef(0);
  useMotionValueEvent(mapX, "change", x => {
    const next = Math.max(0, Math.floor(-x / MAP_STEP));
    if (next !== currentBucket.current) { currentBucket.current = next; setBucket(next); }
  });
  const positions = useMemo(() => {
    const topics = roadmap.filter(n => n.kind === "topic");
    const center = height * 0.53 - CARD_HEIGHT / 2;
    const branchOffset = CARD_HEIGHT + 112;
    const result: Position[] = topics.map((n, i) => ({
      id: n.id, x: 150 + i * MAP_STEP, y: center, branch: false, trigger: null,
    }));
    const sides = new Map<string, number>();
    roadmap.filter(n => n.kind === "branch").forEach(n => {
      const group = n.branchGroup ?? n.id;
      if (!sides.has(group)) sides.set(group, sides.size % 2 === 0 ? -1 : 1);
      const side = sides.get(group)!;
      const parent = result.find(p => p.id === n.trigger);
      if (parent) result.push({
        id: n.id, x: parent.x + (parent.branch ? 0 : side * 95),
        y: parent.y + side * (parent.branch ? CARD_HEIGHT + 70 : branchOffset), branch: true, trigger: n.trigger,
      });
    });
    return result;
  }, [height]);
  const total = roadmap.length;
  const percent = Math.round(completed.size / total * 100);
  const visiblePositions = positions.filter(p => p.x + CARD_WIDTH >= bucket * MAP_STEP - 600 && p.x <= bucket * MAP_STEP + width + 1000);
  return <section className={`roadmap-viewport ${pannable ? "is-pannable" : ""} ${dragging ? "is-dragging" : ""}`}
    aria-label="Mapa de estudos" {...(pannable ? panHandlers : {})}>
    <CanvasBackground mapX={mapX} panY={panY} />
    <header className="canvas-header">
      <div><div className="eyebrow">SHARPCODE <span>/</span> C# .NET</div><h2>Mapa de estudos</h2></div>
      <div className="progress-panel">
        <div className="progress-label"><span>Progresso</span><strong>{percent}%</strong></div>
        <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
        <div className="progress-count">{completed.size} de {total} conteúdos</div>
      </div>
    </header>
    <motion.div className="map-track" style={{ width: MAP_WIDTH, x: mapX, y: panY }}>
      <ConnectorLines positions={positions} width={MAP_WIDTH} viewportWidth={width} mapX={mapX} completed={completed} />
      {visiblePositions.map(p => {
        const node = roadmap.find(n => n.id === p.id)!;
        return <MapNode key={p.id} position={p} mapX={mapX} panY={panY} viewportWidth={width} viewportHeight={height}
          node={node} completed={completed.has(p.id)} onOpen={onOpen} />;
      })}
    </motion.div>
    <footer className="canvas-footer">
      <div className="scroll-hint"><Mark name="scroll" size={19} /><span>Role para explorar</span><Mark name="arrow" size={19} /></div>
      <span className="part-indicator">PARTE <strong>0{activePart}</strong> <span>/ 05</span></span>
    </footer>
  </section>;
});

const MapNode = memo(function MapNode({ position: p, mapX, panY, viewportWidth, viewportHeight, node, completed, onOpen }: {
  position: Position; mapX: MotionValue<number>; panY: MotionValue<number>; viewportWidth: number; viewportHeight: number; node: RoadmapNode;
  completed: boolean; onOpen: (node: RoadmapNode) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const wasVisible = useRef(false);
  const open = useCallback(() => onOpen(node), [onOpen, node]);
  const opacity = useTransform(() => {
    const left = p.x + mapX.get();
    const top = p.y + panY.get();
    return Math.max(0, Math.min(1, (viewportWidth + 70 - left) / 150,
      (left + CARD_WIDTH + 70) / 150, (viewportHeight + 50 - top) / 110, (top + CARD_HEIGHT + 50) / 110));
  });
  const filter = useTransform(opacity, v => v >= 0.999 ? "none" : `blur(${(1 - v) * 5}px)`);
  // Solicita uma nova medição do vidro quando o card entra na viewport.
  const refreshGlass = useCallback(() => {
    const host = cardRef.current?.querySelector<HTMLElement>("[data-glass-host]");
    host?.dispatchEvent(new Event("glass-measure"));
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(refreshGlass);
    return () => cancelAnimationFrame(frame);
  }, [refreshGlass]);
  useMotionValueEvent(opacity, "change", value => {
    const visible = value >= 0.999;
    if (visible && !wasVisible.current) requestAnimationFrame(refreshGlass);
    wasVisible.current = visible;
  });
  return <motion.div ref={cardRef} className="node-position" style={{ left: p.x, top: p.y, width: CARD_WIDTH, height: CARD_HEIGHT, opacity, filter }}>
    <LiquidGlassCard node={node} completed={completed} onOpen={open} />
  </motion.div>;
});
