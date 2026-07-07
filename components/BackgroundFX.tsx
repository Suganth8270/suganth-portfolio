"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function BackgroundFX() {
  const { scrollY } = useScroll();

  // Different parallax speeds create the depth/drift effect.
  const yDna = useTransform(scrollY, [0, 4000], [0, -220]);
  const yMolecule = useTransform(scrollY, [0, 4000], [0, -420]);
  const yFlask = useTransform(scrollY, [0, 4000], [0, -140]);
  const rotateMolecule = useTransform(scrollY, [0, 4000], [0, 45]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* DNA double helix — left edge, tall strand */}
      <motion.svg
        style={{ y: yDna }}
        className="absolute -left-16 top-0 h-56.25 w-13.75 opacity-[0.07]"
        viewBox="0 0 220 900"
        fill="none"
      >
        <path
          d="M40,0 C120,60 20,120 100,180 C180,240 20,300 100,360 C180,420 20,480 100,540 C180,600 20,660 100,720 C180,780 20,840 100,900"
          stroke="#16a34a"
          strokeWidth="3"
        />
        <path
          d="M180,0 C100,60 200,120 120,180 C40,240 200,300 120,360 C40,420 200,480 120,540 C40,600 200,660 120,720 C40,780 200,840 120,900"
          stroke="#16a34a"
          strokeWidth="3"
        />
        {Array.from({ length: 16 }).map((_, i) => (
          <line
            key={i}
            x1={40 + (i % 2 === 0 ? 60 : 20)}
            y1={i * 60}
            x2={180 - (i % 2 === 0 ? 60 : 20)}
            y2={i * 60}
            stroke="#16a34a"
            strokeWidth="2"
          />
        ))}
      </motion.svg>

      {/* Hexagonal molecule ring — right side, rotates slowly on scroll */}
      <motion.svg
        style={{ y: yMolecule, rotate: rotateMolecule }}
        className="absolute -right-24 top-1/3 h-56.25 w-26.25 opacity-[0.06]"
        viewBox="0 0 420 420"
        fill="none"
      >
        <polygon
          points="210,20 370,110 370,290 210,380 50,290 50,110"
          stroke="#059669"
          strokeWidth="3"
        />
        <polygon
          points="210,90 310,145 310,255 210,310 110,255 110,145"
          stroke="#059669"
          strokeWidth="2"
        />
        {[
          [210, 20],
          [370, 110],
          [370, 290],
          [210, 380],
          [50, 290],
          [50, 110],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="8" fill="#059669" />
        ))}
      </motion.svg>

      {/* Flask outline — lower-left, subtle drift */}
      <motion.svg
        style={{ y: yFlask }}
        className="absolute left-[8%] bottom-[5%] h-20 w-16.25 opacity-[0.06]"
        viewBox="0 0 260 320"
        fill="none"
      >
        <path
          d="M100,20 H160 V110 L220,270 C230,295 215,310 190,310 H70 C45,310 30,295 40,270 L100,110 Z"
          stroke="#16a34a"
          strokeWidth="3"
        />
        <line x1="90" y1="20" x2="170" y2="20" stroke="#16a34a" strokeWidth="3" />
        <path d="M55,260 H205" stroke="#16a34a" strokeWidth="2" />
      </motion.svg>
    </div>
  );
}