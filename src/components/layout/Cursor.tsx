"use client";

import { useEffect, useRef } from "react";

/**
 * Small gold dot that trails the pointer and grows into a label over anything
 * with data-cursor="View" or "Drag". The real cursor stays visible.
 * Mouse only, and off when motion is reduced.
 */
export function Cursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!query.matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;

    function render() {
      current.x += (target.x - current.x) * 0.22;
      current.y += (target.y - current.y) * 0.22;
      if (wrap.current) wrap.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      const moving = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.2;
      frame = moving ? requestAnimationFrame(render) : 0;
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        Object.assign(current, target);
        wrap.current?.style.setProperty("opacity", "1");
      }
      const text = (event.target as Element).closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      if (label.current && text) label.current.textContent = text;
      label.current?.style.setProperty("opacity", text ? "1" : "0");
      disc.current?.style.setProperty("transform", `scale(${text ? 1 : 0.11})`);
      if (!frame) frame = requestAnimationFrame(render);
    }

    function onLeave() {
      visible = false;
      wrap.current?.style.setProperty("opacity", "0");
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] opacity-0 transition-opacity duration-hover"
    >
      <div className="absolute -left-[36px] -top-[36px] grid size-[72px] place-items-center">
        <div
          ref={disc}
          className="absolute inset-0 scale-[0.11] rounded-pill bg-gold transition-transform duration-hover ease-out"
        />
        <span
          ref={label}
          className="relative text-[14px] font-semibold text-ink opacity-0 transition-opacity duration-hover"
        />
      </div>
    </div>
  );
}
