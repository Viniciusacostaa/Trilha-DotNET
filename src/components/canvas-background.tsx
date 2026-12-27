"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

export function CanvasBackground({ mapX, panY }: { mapX: MotionValue<number>; panY: MotionValue<number> }) {
  const gridX = useTransform(mapX, value => `${value}px`);
  const gridY = useTransform(panY, value => `${value}px`);
  return <div className="canvas-background" aria-hidden="true">
    <motion.div className="moving-grid" style={{ backgroundPositionX: gridX, backgroundPositionY: gridY }} />
  </div>;
}
