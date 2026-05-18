'use client';

import { motion } from 'framer-motion';

export default function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Lime orb — top right */}
      <motion.div
        className="orb orb-lime"
        style={{ width: 500, height: 500, top: '-10%', right: '-5%' }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -40, 20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Purple orb — bottom left */}
      <motion.div
        className="orb orb-purple"
        style={{ width: 400, height: 400, bottom: '-5%', left: '-10%' }}
        animate={{
          x: [0, -30, 40, 0],
          y: [0, 30, -20, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Blue orb — center */}
      <motion.div
        className="orb orb-blue"
        style={{ width: 300, height: 300, top: '40%', left: '50%' }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -30, 40, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
