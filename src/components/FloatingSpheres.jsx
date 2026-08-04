import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function FloatingSpheres() {
  const { scrollY } = useScroll();

  // Parallax layers based on scroll distance
  const y1 = useTransform(scrollY, [0, 1000], [0, -180]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -320]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -120]);
  const rotate1 = useTransform(scrollY, [0, 1000], [0, 90]);
  const rotate2 = useTransform(scrollY, [0, 1000], [0, -120]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.15]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background Soft Sunlight Radial Aura */}
      <motion.div 
        style={{ scale }}
        className="absolute top-[-10%] right-[-10%] w-[650px] h-[650px] rounded-full bg-gradient-to-br from-amber-300/25 via-yellow-400/10 to-transparent blur-3xl animate-halo pointer-events-none" 
      />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-yellow-300/20 via-amber-200/10 to-transparent blur-3xl pointer-events-none" />

      {/* Floating 3D Golden Orbs (Matches ALUZ original luxury vibe) */}
      <motion.div
        style={{ y: y1, rotate: rotate1 }}
        className="absolute top-[18%] right-[8%] w-16 h-16 rounded-full bg-gradient-to-br from-[#FFE380] via-[#D4AF37] to-[#80610D] shadow-[0_10px_30px_rgba(212,175,55,0.4)] opacity-85 hidden md:block"
      >
        <div className="w-full h-full rounded-full bg-white/30 backdrop-blur-xs inset-0 border border-white/40" />
      </motion.div>

      <motion.div
        style={{ y: y2, rotate: rotate2 }}
        className="absolute top-[45%] left-[5%] w-24 h-24 rounded-full bg-gradient-to-br from-[#FFF0B3] via-[#E5C158] to-[#997A15] shadow-[0_15px_40px_rgba(212,175,55,0.35)] opacity-80 hidden lg:block"
      >
        <div className="w-full h-full rounded-full bg-white/20 inset-0 border border-white/50" />
      </motion.div>

      <motion.div
        style={{ y: y3 }}
        className="absolute top-[75%] right-[12%] w-12 h-12 rounded-full bg-gradient-to-tr from-[#FFD700] via-[#C5A028] to-[#66500A] shadow-[0_8px_25px_rgba(212,175,55,0.4)] opacity-75 hidden md:block"
      />

      <motion.div
        style={{ y: y1 }}
        className="absolute top-[88%] left-[8%] w-20 h-20 rounded-full bg-gradient-to-br from-[#FCE89C] via-[#D4AF37] to-[#73570B] shadow-[0_12px_35px_rgba(212,175,55,0.3)] opacity-70"
      />
    </div>
  );
}
