"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Skip entirely on touch devices — there's no real cursor to enhance.
    const touchDevice = window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(touchDevice);
    if (touchDevice) return;

    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Event delegation on document instead of querySelectorAll at mount time —
    // this catches buttons/links that render later (modals, lazy sections, etc.)
    // without needing to re-scan the DOM or use a MutationObserver.
    const handleOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest(
        "button, a, [data-cursor-hover]"
      );
      setHover(Boolean(target));
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleOver);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleOver);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      {/* Outer ring — lags slightly behind for a trailing feel */}
      <motion.div
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: hover ? 1.6 : 1,
          opacity: hover ? 0.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25, mass: 0.5 }}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border-2 border-green-500 pointer-events-none z-[9999] mix-blend-difference"
      />

      {/* Inner dot — tracks the cursor almost instantly */}
      <motion.div
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: hover ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 700, damping: 35 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-green-500 pointer-events-none z-[9999] shadow-[0_0_20px_rgba(34,197,94,0.7)]"
      />
    </>
  );
}