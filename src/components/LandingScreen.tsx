/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { SoftButton } from "./common/Button";
import { ShieldCheck, Sparkles } from "lucide-react";
import { Mascot } from "./Mascot";

interface LandingScreenProps {
  onBegin: () => void;
  onAdmin: () => void;
}

export function LandingScreen({ onBegin, onAdmin }: LandingScreenProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-geo-bg relative overflow-hidden p-8 text-center"
      style={{ 
        backgroundImage: "url('/home_background.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full space-y-4 md:space-y-8 relative z-10"
      >
        <div className="space-y-1 md:space-y-2">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="w-full max-w-sm mx-auto mb-2 md:mb-4 relative"
          >
            <img src="/lumipal_welcome.png" alt="LumiPal" className="w-full h-auto object-contain drop-shadow-2xl" />
          </motion.div>
          <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-geo-heading font-serif italic tracking-tight">
            Welcome to <span className="text-geo-gold">LumiPal</span>
          </h1>
          <p className="text-geo-text text-sm md:text-base font-medium opacity-70">
            A magical journey of learning and discovery with your new companion.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 pt-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <SoftButton 
              variant="accent"
              size="lg"
              onClick={onBegin}
              className="px-10 py-5 text-lg rounded-full shadow-2xl border-4 border-white"
            >
              Begin my learning
            </SoftButton>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            onClick={onAdmin}
            className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-5 py-2.5 rounded-full border-4 border-geo-gold text-geo-gold font-black uppercase tracking-[0.2em] text-[10px] shadow-xl transition-all"
          >
            <ShieldCheck className="w-4 h-4" />
            Admin Mode
          </motion.button>
        </div>
      </motion.div>

      {/* Floating Sparkles */}
      <div className="absolute top-1/4 left-1/4 animate-bounce duration-1000">
        <Sparkles className="text-geo-gold w-8 h-8 opacity-20" />
      </div>
      <div className="absolute bottom-1/4 right-1/4 animate-bounce duration-3000">
        <Sparkles className="text-geo-gold w-12 h-12 opacity-20" />
      </div>
    </div>
  );
}
