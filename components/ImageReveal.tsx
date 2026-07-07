"use client";

import { useEffect, useId, useRef, useState } from "react";

export default function ImageReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  // useId() gives a stable id that matches between server and client render,
  // avoiding hydration mismatches. Colons aren't safe in a CSS url(#id)
  // reference, so strip them out.
  const filterId = useId().replace(/:/g, "");
  const maskId = useId().replace(/:/g, "");

  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [radius, setRadius] = useState(0);
  const [size, setSize] = useState({ w: 550, h: 700 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setSize({
          w: containerRef.current.clientWidth,
          h: containerRef.current.clientHeight,
        });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setRadius(130); // reveal size — tweak to taste
  const handleMouseLeave = () => setRadius(0);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-[550px] max-w-full aspect-[550/700] overflow-hidden rounded-3xl shadow-2xl"
    >
      {/* Bottom image (college photo) — revealed through the wavy hole */}
      <img
        src="/images/college.png"
        alt="College"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* SVG definitions: liquid distortion filter + the mask that uses it */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id={filterId} x="-60%" y="-60%" width="220%" height="220%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.03"
              numOctaves="2"
              seed="3"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="10s"
                values="0.012 0.03;0.022 0.045;0.012 0.03"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="40"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={size.w}
            height={size.h}
          >
            <rect width={size.w} height={size.h} fill="white" />
            <circle
              cx={pos.x}
              cy={pos.y}
              r={radius}
              fill="black"
              filter={`url(#${filterId})`}
              style={{ transition: "r 200ms ease-out" }}
            />
          </mask>
        </defs>
      </svg>

      {/* Top image (main research photo) — masked with the wavy shape at the cursor */}
      <img
        src="/images/researcher.png"
        alt="Research"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          WebkitMaskImage: `url(#${maskId})`,
          maskImage: `url(#${maskId})`,
        }}
      />
    </div>
  );
}