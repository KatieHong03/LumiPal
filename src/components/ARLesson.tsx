/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Stars, Center, RoundedBox, PerspectiveCamera } from "@react-three/drei";
import { Topic, Flashcard } from "../types";
import { ArrowLeft, Sparkles, Wand2 } from "lucide-react";
import { SoftButton } from "./common/Button";

interface ARLessonProps {
  topic: Topic;
  mascotId: string;
  onExit: () => void;
  onFinish: () => void;
}

export function ARLesson({ topic, mascotId, onExit, onFinish }: ARLessonProps) {
  const MASCOT_VISUALS: Record<string, string> = {
    'lumi': "https://lh3.googleusercontent.com/d/1W6932ZqKwiamXMGIN6jxT3_2WRvvXwjI",
    'koda': "/mascot_1.png",
    'mochi': "/mascot_2.png",
    'pippin': "/mascot_3.png",
    'sage': "/mascot_4.png",
    'bumble': "/mascot_5.png",
    'nilla': "/mascot_6.png",
  };

  const mascotImg = MASCOT_VISUALS[mascotId] || MASCOT_VISUALS['lumi'];

  // Preset notes logic
  const notes = [
    "Key Point 1: Take your time to understand the core concept.",
    "Key Point 2: Practice makes progress! Don't be afraid to make mistakes.",
    "Key Point 3: Look for patterns and connections in what you learn.",
    "Fun Fact: Learning something new every day keeps your brain happy!"
  ];

  return (
    <div className="fixed inset-0 bg-geo-bg z-[70] overflow-hidden flex flex-col watercolor-bg">
      {/* Decorative Blobs */}
      <div className="absolute top-10 right-20 w-64 h-64 bg-geo-yellow/20 rounded-full blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-geo-blue/10 rounded-full blur-3xl animate-float-medium pointer-events-none" />

      {/* Header */}
      <header className="relative z-30 p-6 flex justify-between items-start shrink-0">
        <button 
          onClick={onExit}
          className="p-4 bg-white/60 hover:bg-white/80 backdrop-blur-md rounded-2xl border-4 border-white text-geo-text transition-all group shadow-sm"
        >
          <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
        </button>

        <div className="flex flex-col items-end">
          <div className="px-6 py-3 bg-white/60 backdrop-blur-xl rounded-[24px] border-4 border-white flex items-center gap-3 shadow-xl">
            <Sparkles className="w-5 h-5 text-geo-gold" />
            <h1 className="text-2xl font-serif font-black italic text-geo-heading tracking-tight">
                {topic.title}
            </h1>
          </div>
          <p className="text-geo-gold text-[8px] font-black uppercase tracking-[0.4em] mt-2 opacity-60 mr-3">
              Lesson Overview
          </p>
        </div>
      </header>

      <main className="flex-1 relative z-20 flex flex-col md:flex-row items-center justify-center gap-8 px-8 md:px-16 overflow-hidden">
        {/* Mascot - Just the figure, static */}
        <div className="relative order-2 md:order-1 flex-1 flex items-center justify-center">
          <div className="relative">
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-40 h-8 bg-geo-gold/10 blur-3xl rounded-full" />
            <img 
              src={mascotImg} 
              alt="LumiPal"
              className="w-[200px] h-[200px] md:w-[400px] md:h-[400px] object-contain drop-shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Study Notes Card */}
        <div className="w-full max-w-md bg-white/60 backdrop-blur-2xl rounded-[40px] border-4 border-white p-8 flex flex-col gap-6 shadow-xl order-1 md:order-2 flex-1">
          <div className="flex items-center gap-3 border-b border-geo-gold/10 pb-4">
            <div className="p-2 bg-geo-gold/10 rounded-xl">
              <Wand2 className="w-5 h-5 text-geo-gold" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-geo-heading font-serif italic">Lesson Prep</h3>
              <p className="text-[9px] font-black uppercase tracking-widest text-geo-gold opacity-60">Quick notes for your lesson</p>
            </div>
          </div>

          <div className="space-y-4 overflow-y-auto custom-scrollbar">
            {notes.map((note, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-geo-gold mt-2 shrink-0" />
                <p className="text-geo-text/80 text-base leading-relaxed font-serif italic">
                  {note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer / Action */}
      <footer className="relative z-30 p-8 flex flex-col items-center gap-6 shrink-0">
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <SoftButton 
                variant="accent" 
                size="lg" 
                onClick={onFinish}
                className="py-6 py-8 px-20 text-2xl font-black rounded-full border-8 border-white shadow-2xl bg-geo-gold text-white"
            >
                FINISH LESSON
            </SoftButton>
        </motion.div>

        <div className="flex gap-3">
            {[1, 2, 3].map(i => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20" />
            ))}
        </div>
      </footer>
    </div>
  );
}
