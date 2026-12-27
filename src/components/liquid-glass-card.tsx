"use client";

import { motion } from "framer-motion";
import { memo } from "react";
import { GlassButton } from "./liquid-glass/glass-button";
import type { RoadmapNode } from "../data/roadmap";

export const LiquidGlassCard = memo(function LiquidGlassCard({ node, completed, onOpen }: {
  node: RoadmapNode; completed: boolean; onOpen: () => void;
}) {
  return <motion.div layoutId={`node-${node.id}`} className={`card-shell ${completed ? "is-complete" : ""}`}
    transition={{ type: "spring", stiffness: 220, damping: 27 }}>
    <GlassButton surface="liquid" pull={false} size="xl" className="roadmap-glass" onClick={onOpen}>
      <span className="card-content">
        <span className="card-index">{node.kind === "branch" ? `RAMIFICAÇÃO ${node.branchGroup ?? node.id}${node.branchStep !== undefined && node.branchStep > 0 ? ` · ETAPA 0${node.branchStep + 1}` : ""}` : `PARTE 0${node.part} · ${node.id}`}</span>
        <span className="card-title">{node.title}</span>
        <span className="card-description">{node.description}</span>
      </span>
    </GlassButton>
  </motion.div>;
});
