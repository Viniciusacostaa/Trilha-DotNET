"use client";

import { AnimatePresence, LayoutGroup, useMotionValue, useMotionValueEvent, useSpring, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { roadmap, type RoadmapNode } from "../data/roadmap";
import { CurtainTransition } from "./curtain-transition";
import { ExpandedNodeModal } from "./expanded-node-modal";
import { MAP_STEP, MAP_WIDTH, RoadmapCanvas } from "./roadmap-canvas";
import { useCanvasPan } from "./use-canvas-pan";

const STORAGE_KEY = "sharpcode-completed-v1";

export function StudyExperience() {
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<RoadmapNode | null>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [canvasReady, setCanvasReady] = useState(false);
  const [activePart, setActivePart] = useState(1);
  const visibility = useRef({ hero: true, ready: false, part: 1 });
  const scroll = useMotionValue(0);
  const smoothScroll = useSpring(scroll, { stiffness: 180, damping: 32, mass: 0.8, restDelta: 0.5 });
  const travel = Math.max(0, MAP_WIDTH - viewport.width);
  const distance = useTransform(smoothScroll, v => Math.max(0, Math.min(travel, v - viewport.height)));
  const pan = useCanvasPan(distance, -travel - 120, viewport.height * 0.5 + 500);
  const mapX = useTransform(() => Math.min(120, Math.max(-travel - 120, -distance.get() + pan.panX.get())));
  const heroX = useTransform(smoothScroll, v => `${-Math.max(0, Math.min(1, v / (viewport.height * 0.45))) * 100}%`);
  const canvasX = useTransform(smoothScroll, v => `${(1 - Math.max(0, Math.min(1, (v / viewport.height - 0.55) / 0.45))) * 100}%`);

  useEffect(() => {
    const resize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    const update = () => scroll.set(window.scrollY);
    resize();
    update();
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) setCompleted(new Set(saved.filter((id): id is string => typeof id === "string" && roadmap.some(n => n.id === id))));
    } catch { /* Storage indisponível ou conteúdo inválido. */ }
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", update);
    };
  }, [scroll]);

  useMotionValueEvent(smoothScroll, "change", v => {
    const hero = v < viewport.height * 0.45;
    const ready = v >= viewport.height * 0.995;
    if (visibility.current.hero !== hero) { visibility.current.hero = hero; setHeroVisible(hero); }
    if (visibility.current.ready !== ready) { visibility.current.ready = ready; setCanvasReady(ready); }
  });
  useMotionValueEvent(mapX, "change", x => {
    const topics = roadmap.filter(n => n.kind === "topic");
    const index = Math.min(topics.length - 1, Math.max(0, Math.floor((-x + viewport.width * 0.4 - 150) / MAP_STEP)));
    const part = topics[index].part;
    if (visibility.current.part !== part) { visibility.current.part = part; setActivePart(part); }
  });

  useEffect(() => {
    const wheel = (e: WheelEvent) => {
      if (!selected && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        window.scrollBy(0, e.deltaX);
      }
    };
    window.addEventListener("wheel", wheel, { passive: false });
    return () => window.removeEventListener("wheel", wheel);
  }, [selected]);

  const toggle = useCallback(() => {
    if (!selected) return;
    setCompleted(old => {
      const next = new Set(old);
      if (next.has(selected.id)) next.delete(selected.id); else next.add(selected.id);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...next])); } catch { /* Storage indisponível. */ }
      return next;
    });
  }, [selected]);
  const close = useCallback(() => setSelected(null), []);
  const open = useCallback((node: RoadmapNode) => setSelected(node), []);

  return <LayoutGroup>
    <div className="scroll-space" style={{ height: `calc(200vh + ${travel}px)` }} />
    <main className="experience">
      <CurtainTransition heroX={heroX} canvasX={canvasX} heroVisible={heroVisible}>
        <div inert={!canvasReady || !!selected}>
          <RoadmapCanvas width={viewport.width} height={viewport.height} mapX={mapX} panY={pan.panY}
            panHandlers={pan.handlers} dragging={pan.dragging} pannable={canvasReady}
            completed={completed} onOpen={open} activePart={activePart} />
        </div>
      </CurtainTransition>
    </main>
    <AnimatePresence>
      {selected && <ExpandedNodeModal key={selected.id} node={selected} completed={completed.has(selected.id)} onToggle={toggle} onClose={close} />}
    </AnimatePresence>
  </LayoutGroup>;
}
