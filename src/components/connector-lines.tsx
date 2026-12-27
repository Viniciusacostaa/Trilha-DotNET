"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { memo, useId, useMemo } from "react";

export type Position = { id: string; x: number; y: number; branch: boolean; trigger: string | null };
export const CARD_WIDTH = 290;
export const CARD_HEIGHT = 168;

function connectionPath(from: Position, to: Position) {
  const branch = to.branch;
  const x1 = from.x + (branch ? CARD_WIDTH / 2 : CARD_WIDTH);
  const y1 = from.y + (branch ? (to.y < from.y ? 0 : CARD_HEIGHT) : CARD_HEIGHT / 2);
  const x2 = to.x + (branch ? CARD_WIDTH / 2 : 0);
  const y2 = to.y + (branch ? (to.y < from.y ? CARD_HEIGHT : 0) : CARD_HEIGHT / 2);
  return branch
    ? `M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`
    : `M ${x1} ${y1} C ${x1 + 45} ${y1}, ${x2 - 45} ${y2}, ${x2} ${y2}`;
}

export const ConnectorLines = memo(function ConnectorLines({ positions, width, viewportWidth, mapX, completed }: {
  positions: Position[]; width: number; viewportWidth: number; mapX: MotionValue<number>; completed: Set<string>;
}) {
  const clipId = `connections-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const edges = useMemo(() => {
    const central = positions.filter(p => !p.branch);
    const pairs = central.slice(1).map((to, i) => ({ from: central[i], to }));
    for (const to of positions.filter(p => p.branch)) {
      const from = positions.find(p => p.id === to.trigger);
      if (from) pairs.push({ from, to });
    }
    return pairs.map(({ from, to }) => ({ from: from.id, to: to.id, d: connectionPath(from, to) }));
  }, [positions]);
  // Uma única máscara revela as curvas conforme a trilha entra na viewport.
  const revealWidth = useTransform(mapX, x => Math.max(0, Math.min(width, viewportWidth - x - 80)));
  return <svg className="connectors" width={width} height="100%" aria-hidden="true">
    <defs>
      <clipPath id={clipId}><motion.rect x={0} y={-2000} height={5000} width={revealWidth} /></clipPath>
    </defs>
    <g clipPath={`url(#${clipId})`}>
      {edges.map(edge => {
        const done = completed.has(edge.to) || (edge.from === "1.1" && completed.has(edge.from));
        return <path key={`${edge.from}-${edge.to}`} d={edge.d} fill="none"
          stroke={done ? "#7000ff" : "#777782"} strokeOpacity={done ? 0.9 : 0.48} strokeWidth={done ? 1.8 : 1.2} />;
      })}
    </g>
  </svg>;
});
