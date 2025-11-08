"use client";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";

export default function Interactive3DCard() {
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-96 h-60 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
    >
      {/* Objetos flotantes */}
      <motion.div
        animate={{
          y: hovered ? -10 : 0,
          x: hovered ? 10 : 0,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 10 }}
        className="absolute top-10 left-14 w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 blur-sm opacity-90"
        style={{ transform: "translateZ(40px)" }}
      ></motion.div>

      <motion.div
        animate={{
          y: hovered ? 8 : 0,
          x: hovered ? -12 : 0,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 12 }}
        className="absolute bottom-14 right-16 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 blur-sm opacity-80"
        style={{ transform: "translateZ(60px)" }}
      ></motion.div>

      <motion.div
        animate={{
          y: hovered ? -6 : 0,
          x: hovered ? 6 : 0,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className="absolute top-1/2 left-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 blur-md opacity-70"
        style={{ transform: "translateZ(80px) translate(-50%, -50%)" }}
      ></motion.div>

      {/* Contenido */}
      <div className="relative z-10 flex flex-col justify-end h-full p-6 text-white">
        <h2 className="text-2xl font-bold">🌌 Interacción 3D</h2>
        <p className="text-white/70 text-sm">Círculos flotantes con profundidad</p>
      </div>

      {/* Efecto de luz */}
      <motion.div
        animate={{ opacity: hovered ? 0.3 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent"
      ></motion.div>
    </motion.div>
  );
}
