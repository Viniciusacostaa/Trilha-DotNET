"use client";

import { useMotionValue, type MotionValue } from "framer-motion";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";

type Gesture = { pointerId: number; startX: number; startY: number; lastX: number; lastY: number; dragging: boolean };

export function useCanvasPan(distance: MotionValue<number>, minX: number, maxY: number) {
  const panX = useMotionValue(0);
  const panY = useMotionValue(0);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const [dragging, setDragging] = useState(false);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    suppressClick.current = false;
    gesture.current = {
      pointerId: event.pointerId, startX: event.clientX, startY: event.clientY,
      lastX: event.clientX, lastY: event.clientY, dragging: false,
    };
  };
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const g = gesture.current;
    if (!g || g.pointerId !== event.pointerId) return;
    if (!g.dragging) {
      if (Math.hypot(event.clientX - g.startX, event.clientY - g.startY) < 5) return;
      g.dragging = true;
      suppressClick.current = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const dx = event.clientX - g.lastX;
    const dy = event.clientY - g.lastY;
    const base = -distance.get();
    const currentX = Math.min(120, Math.max(minX, base + panX.get()));
    panX.set(Math.min(120, Math.max(minX, currentX + dx)) - base);
    panY.set(Math.min(maxY, Math.max(-maxY, panY.get() + dy)));
    g.lastX = event.clientX;
    g.lastY = event.clientY;
    event.preventDefault();
  };
  const finish = (event: PointerEvent<HTMLElement>) => {
    if (gesture.current?.pointerId !== event.pointerId) return;
    gesture.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
    if (!gesture.current?.dragging && gesture.current?.pointerId === event.pointerId) gesture.current = null;
  };
  const onClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (suppressClick.current && event.detail !== 0) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick.current = false;
    }
  };
  return {
    panX, panY, dragging,
    handlers: { onPointerDown, onPointerMove, onPointerUp: finish, onPointerCancel: finish, onPointerLeave, onClickCapture },
  };
}
