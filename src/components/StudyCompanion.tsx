/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { X, Sparkles, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

interface StudyCompanionProps {
  onClose: () => void;
  subject: string;
}

export function StudyCompanion({ onClose, subject }: StudyCompanionProps) {
  const [message, setMessage] = useState("I'm so happy to study with you!");
  const mascotUrl = "https://lh3.googleusercontent.com/d/1vqsdBYWcFkHOUniONPXU5nItAkW7seZr";

  const studyMessages = [
    `Analyzing ${subject} data... You're doing great!`,
    "Take a deep breath. Focus is your superpower.",
    "I'm keeping a watch while you conquer this task!",
    "Remember: every small step adds up to big knowledge.",
    `Studying ${subject} makes my lights glow brighter!`,
    "Don't forget to stay hydrated!",
    "You possess the wisdom of a great scholar."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomMsg = studyMessages[Math.floor(Math.random() * studyMessages.length)];
      setMessage(randomMsg);
    }, 10000);
    return () => clearInterval(interval);
  }, [subject]);

  return (
    <div className="fixed inset-0 z-[80] bg-white/20 backdrop-blur-xl flex flex-col items-center justify-center p-8 overflow-hidden">
      {/* Decorative AR Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 bg-geo-blue/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-geo-yellow/20 rounded-full blur-[120px] animate-pulse" />
        
        {/* AR Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}></div>
      </div>

      <header className="absolute top-8 left-8 right-8 flex justify-between items-center z-10">
        <div className="flex items-center gap-3 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/50 shadow-sm">
          <div className="w-3 h-3 bg-geo-leaf rounded-full animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-geo-leaf">LumiPal AR Mode</span>
        </div>
        <button 
          onClick={onClose}
          className="w-12 h-12 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white transition-all shadow-sm"
        >
          <X className="w-6 h-6 text-geo-text" />
        </button>
      </header>

      <div className="relative flex flex-col items-center max-w-lg w-full">
        {/* AR Circle Base */}
        <div className="absolute bottom-0 w-80 h-20 bg-geo-border/10 rounded-[100%] blur-2xl transform translate-y-10" />
        
        <motion.div 
          animate={{ 
            y: [0, -15, 0],
            rotate: [2, -2, 2]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative w-80 h-80 flex items-center justify-center z-20"
        >
          <img 
            src={mascotUrl} 
            alt="LumiPal AR" 
            className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
            referrerPolicy="no-referrer"
          />
          
          {/* Sparkles around mascot */}
          <div className="absolute -top-4 -left-4 animate-bounce">✨</div>
          <div className="absolute top-1/2 -right-8 animate-pulse text-geo-gold">✨</div>
        </motion.div>

        {/* Floating Message */}
        <motion.div 
          key={message}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="mt-12 bg-white/80 backdrop-blur-lg p-8 rounded-full border border-white/50 shadow-xl relative text-center"
        >
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-geo-green px-3 py-1 rounded-full border border-geo-green-border">
             <MessageCircle className="w-3 h-3 text-geo-leaf" />
          </div>
          <p className="text-xl font-serif italic text-geo-heading leading-relaxed">
            "{message}"
          </p>
        </motion.div>
        
        <div className="mt-12 flex gap-4">
           <div className="flex items-center gap-2 px-6 py-3 bg-geo-sidebar/40 backdrop-blur-md rounded-2xl border border-white/50 text-[10px] font-bold uppercase tracking-widest text-geo-text">
             <Sparkles className="w-4 h-4 text-geo-gold" /> Studying: {subject}
           </div>
        </div>
      </div>

      {/* Footer Info */}
      <footer className="absolute bottom-8 text-center">
         <p className="text-[10px] items-center gap-1 font-bold uppercase tracking-[0.4em] opacity-40">
           Digital Companion Active
         </p>
      </footer>
    </div>
  );
}
