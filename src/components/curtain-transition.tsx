"use client";

import { motion, type MotionValue } from "framer-motion";
import { HeroSection } from "./hero-section";

export function CurtainTransition({ heroX, canvasX, heroVisible, children }: {
  heroX: MotionValue<string>; canvasX: MotionValue<string>; heroVisible: boolean; children: React.ReactNode;
}) {
  return <>
    <motion.div className="scene-layer hero-layer" style={{ x: heroX }} aria-hidden={!heroVisible}>
      <HeroSection />
    </motion.div>
    <motion.div className="scene-layer canvas-layer" style={{ x: canvasX }}>
      {children}
    </motion.div>
  </>;
}
