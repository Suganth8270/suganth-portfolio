"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  FileText,
  ChevronRight,
} from "lucide-react";

function Linkedin({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Generate particle positions only after mount (client-side) so the
  // server-rendered HTML has nothing random to mismatch against.
  const [particles, setParticles] = useState<{ left: number; top: number }[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 18 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
      }))
    );
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-green-200 bg-gradient-to-b from-white via-green-50 to-white">

      {/* ==============================
            Background Glow
      =============================== */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-0 h-[350px] w-[350px] rounded-full bg-green-300/30 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[300px] w-[300px] rounded-full bg-emerald-300/30 blur-[140px]" />

        <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-400/20 blur-[120px]" />

      </div>

      {/* ==============================
            Floating Particles
      =============================== */}

      <div className="absolute inset-0 pointer-events-none">

        {particles.map((particle, index) => (
          <motion.div
            key={index}
            className="absolute h-2 w-2 rounded-full bg-green-500/40"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [-15, 15, -15],
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 4 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}

      </div>

      {/* ==============================
            Animated DNA Border
      =============================== */}

      <div className="absolute top-0 left-0 w-full overflow-hidden">

        <motion.div
          className="flex gap-8 whitespace-nowrap py-2"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-green-600/60"
            >
              <div className="h-2 w-2 rounded-full bg-green-600" />

              <div className="h-[1px] w-10 bg-emerald-600" />

              <div className="h-2 w-2 rounded-full bg-emerald-400" />

              <div className="h-[1px] w-10 bg-green-400/50" />
            </div>
          ))}
        </motion.div>

      </div>

      {/* ==============================
            Main Container
      =============================== */}

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-7xl px-6 pt-24 pb-10"
      >

        {/* ======================================================
              PART 2 STARTS HERE
              Left Section
              Quick Links
              Contact Cards
              Social Links
        ======================================================= */}

{/* ==============================
      Footer Grid
============================== */}

<div className="grid grid-cols-1 gap-12 lg:grid-cols-4">

  {/* ================= Left Section ================= */}

  <motion.div
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6 }}
    className="space-y-6"
  >
    <div>
      <h2 className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 bg-clip-text text-4xl font-bold text-transparent">
        SUGANTH G
      </h2>

      <div className="mt-4 flex flex-wrap gap-2">

        <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs text-green-700">
          Biotechnology
        </span>

        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-700">
          Bioinformatics
        </span>

        <span className="rounded-full border border-green-600/30 bg-green-600/10 px-3 py-1 text-xs text-green-800">
          Research
        </span>

      </div>
    </div>

    <p className="max-w-sm leading-8 text-gray-600">
      Passionate about sustainable biotechnology,
      computational biology and building innovative
      software solutions for healthcare and life science
      research.
    </p>

  </motion.div>

  {/* ================= Quick Links ================= */}

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
  >

    <h3 className="mb-6 text-xl font-semibold text-gray-900">
      Explore
    </h3>

    <div className="space-y-4">

      {[
        "Home",
        "About",
        "Skills",
        "Projects",
        "Research",
        "Contact",
      ].map((item) => (

        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          className="group flex items-center gap-3 text-gray-600 transition hover:text-green-600"
        >
          <ChevronRight
            size={16}
            className="transition group-hover:translate-x-1"
          />

          {item}

        </a>

      ))}

    </div>

  </motion.div>

  {/* ================= Contact Cards ================= */}

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >

    <h3 className="mb-6 text-xl font-semibold text-gray-900">
      Contact
    </h3>

    <div className="space-y-4">

      <div className="rounded-2xl border border-green-900/10 bg-green-50/60 p-4 backdrop-blur-xl transition hover:border-green-400/40 hover:bg-green-100">

        <div className="mb-2 flex items-center gap-3 text-green-700">
          <Mail size={18} />
          <span className="font-medium">Email</span>
        </div>

        <p className="break-all text-sm text-gray-600">
          g.suganth8270@gmail.com
        </p>

      </div>

      <div className="rounded-2xl border border-green-900/10 bg-green-50/60 p-4 backdrop-blur-xl transition hover:border-green-400/40 hover:bg-green-100">

        <div className="mb-2 flex items-center gap-3 text-green-700">
          <Phone size={18} />
          <span className="font-medium">Phone</span>
        </div>

        <p className="text-sm text-gray-600">
          +91 9489883303
        </p>

      </div>

      <div className="rounded-2xl border border-green-900/10 bg-green-50/60 p-4 backdrop-blur-xl transition hover:border-green-400/40 hover:bg-green-100">

        <div className="mb-2 flex items-center gap-3 text-green-700">
          <MapPin size={18} />
          <span className="font-medium">Location</span>
        </div>

        <p className="text-sm text-gray-600">
          Erode, Tamil Nadu
        </p>

      </div>

    </div>

  </motion.div>

  {/* ================= Connect ================= */}

  <motion.div
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
  >

    <h3 className="mb-6 text-xl font-semibold text-gray-900">
      Connect
    </h3>

    <div className="space-y-4">

      <a
        href="mailto:g.suganth8270@gmail.com"
        className="group flex items-center justify-between rounded-2xl border border-green-900/10 bg-green-50/60 p-4 backdrop-blur-xl transition-all hover:scale-[1.03] hover:border-green-400/50 hover:bg-green-100"
      >
        <div className="flex items-center gap-3">
          <Mail className="text-green-700" size={20} />
          <span className="text-gray-700">Email</span>
        </div>

        <ChevronRight className="text-gray-500 transition group-hover:translate-x-1" />
      </a>

      <a
        href="https://www.linkedin.com/in/suganthoff3125"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-green-900/10 bg-green-50/60 p-4 backdrop-blur-xl transition-all hover:scale-[1.03] hover:border-green-400/50 hover:bg-green-100"
      >
        <div className="flex items-center gap-3">
          <Linkedin className="text-green-700" size={20} />
          <span className="text-gray-700">LinkedIn</span>
        </div>

        <ChevronRight className="text-gray-500 transition group-hover:translate-x-1" />
      </a>

      <a
        href="/resume.pdf"
        target="_blank"
        className="group flex items-center justify-between rounded-2xl border border-green-900/10 bg-green-50/60 p-4 backdrop-blur-xl transition-all hover:scale-[1.03] hover:border-green-400/50 hover:bg-green-100"
      >
        <div className="flex items-center gap-3">
          <FileText className="text-green-700" size={20} />
          <span className="text-gray-700">Resume</span>
        </div>

        <ChevronRight className="text-gray-500 transition group-hover:translate-x-1" />
      </a>

    </div>

  </motion.div>

</div>
{/* ==============================
      Divider
============================== */}

<div className="my-14 h-px w-full bg-gradient-to-r from-transparent via-green-400/50 to-transparent" />

{/* ==============================
      Bottom Section
============================== */}

<div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

  {/* Left Side */}

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    className="space-y-3"
  >
    <p className="text-sm text-gray-600">
      Crafted with passion for
      <span className="ml-1 font-medium text-green-700">
        Bioinformatics
      </span>
      ,
      <span className="ml-1 font-medium text-emerald-700">
        Biotechnology
      </span>
      &
      <span className="ml-1 font-medium text-green-800">
        Software Engineering
      </span>
    </p>

    <div className="flex flex-wrap items-center gap-3">

      {[
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
      ].map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs text-green-700"
        >
          {tech}
        </span>
      ))}

    </div>
  </motion.div>

  {/* Center */}

  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
    className="text-center"
  >
    <p className="text-sm text-gray-500">
      © {new Date().getFullYear()} Suganth G.
    </p>

    <p className="mt-2 text-xs text-gray-500">
      All Rights Reserved.
    </p>
  </motion.div>

  {/* Scroll To Top */}

  <motion.button
    whileHover={{
      scale: 1.08,
      rotate: 360,
    }}
    whileTap={{
      scale: 0.92,
    }}
    transition={{
      duration: 0.5,
    }}
    onClick={scrollToTop}
    className="group relative h-16 w-16 overflow-hidden rounded-full border border-green-400/40 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-xl"
  >

    {/* Glow */}

    <div className="absolute inset-0 rounded-full bg-green-400/20 blur-xl transition group-hover:bg-green-300/40" />

    {/* Rotating Ring */}

    <motion.div
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute inset-1 rounded-full border border-dashed border-green-400/40"
    />

    {/* Arrow */}

    <ArrowUp
      size={24}
      className="relative z-10 mx-auto text-green-700"
    />

  </motion.button>

</div>

{/* ==============================
      Footer Signature
============================== */}

<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ delay: 0.5 }}
  className="mt-10 text-center"
>

  <p className="text-xs tracking-[0.35em] text-green-700/50 uppercase">
    Exploring Life Through Code & Science
  </p>

</motion.div>
{/* ============================================
        Bottom Glow Effects
============================================ */}

<div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 overflow-hidden">

  {/* Left Glow */}
  <motion.div
    animate={{
      opacity: [0.3, 0.6, 0.3],
      scale: [1, 1.15, 1],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
    }}
    className="absolute -bottom-24 left-10 h-52 w-52 rounded-full bg-green-400/20 blur-[120px]"
  />

  {/* Right Glow */}
  <motion.div
    animate={{
      opacity: [0.2, 0.5, 0.2],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: 7,
      repeat: Infinity,
    }}
    className="absolute -bottom-20 right-10 h-52 w-52 rounded-full bg-emerald-400/20 blur-[120px]"
  />

</div>

{/* ============================================
        Animated Bottom Border
============================================ */}

<motion.div
  animate={{
    backgroundPosition: ["0% 50%", "100% 50%"],
  }}
  transition={{
    duration: 8,
    repeat: Infinity,
    ease: "linear",
  }}
  className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-green-400 via-emerald-500 to-green-600 bg-[length:200%_100%]"
/>

{/* ============================================
        Floating Molecules
============================================ */}

<div className="pointer-events-none absolute inset-0 overflow-hidden">

  {[...Array(8)].map((_, i) => (
    <motion.div
      key={i}
      className="absolute rounded-full border border-green-500/30"
      style={{
        width: 14 + i * 5,
        height: 14 + i * 5,
        left: `${10 + i * 11}%`,
        top: `${70 + (i % 3) * 8}%`,
      }}
      animate={{
        y: [-10, 10, -10],
        opacity: [0.15, 0.5, 0.15],
      }}
      transition={{
        duration: 4 + i,
        repeat: Infinity,
      }}
    />
  ))}

</div>

{/* ============================================
        DNA Dots
============================================ */}

<div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 opacity-40">

  {[...Array(18)].map((_, i) => (
    <motion.div
      key={i}
      animate={{
        y: i % 2 === 0 ? [-3, 3, -3] : [3, -3, 3],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        delay: i * 0.08,
      }}
      className="h-2 w-2 rounded-full bg-green-600"
    />
  ))}

</div>

{/* ============================================
        Noise Overlay
============================================ */}

<div
  className="pointer-events-none absolute inset-0 opacity-[0.03]"
  style={{
    backgroundImage:
      "radial-gradient(circle, #16a34a 1px, transparent 1px)",
    backgroundSize: "18px 18px",
  }}
/>
</motion.div>
    </footer>
  );
}