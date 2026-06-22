/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { cn } from "../lib/utils";

interface MascotProps {
  mood?: 'happy' | 'curious' | 'confused' | 'sleepy';
  className?: string;
  size?: number;
  isEating?: boolean;
}

export function Mascot({ mood = 'happy', className, size = 200, isEating = false, mascotId = 'lumi' }: MascotProps & { mascotId?: string }) {
  const MASCOT_VISUALS: Record<string, string> = {
    'lumi': "https://lh3.googleusercontent.com/d/1ZYFdqVrVKG7DOLLYV2B_s7ItyEsTPjH5",
    'koda': "/mascot_1.png",
    'mochi': "/mascot_2.png",
    'pippin': "/mascot_3.png",
    'sage': "/mascot_4.png",
    'bumble': "/mascot_5.png",
    'nilla': "/mascot_6.png",
  };

  const normalImg = MASCOT_VISUALS[mascotId] || MASCOT_VISUALS['lumi'];
  const eatingImg = "/condition_eat_pudding.png";

  return (
    <motion.div 
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      animate={{
        y: isEating ? [0, -2, 0] : [0, -5, 0],
        scale: isEating ? [1, 1.05, 1] : 1
      }}
      transition={{
        duration: isEating ? 0.5 : 4,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <img 
        src={isEating ? eatingImg : normalImg} 
        alt={`LumiPal Mascot ${mascotId}`}
        className={cn("w-full h-full object-contain transition-all duration-300", isEating && "scale-110")}
        referrerPolicy="no-referrer"
      />
      {/* Visual feedback for mood if needed could be added here as small overlays */}
    </motion.div>
  );
}
