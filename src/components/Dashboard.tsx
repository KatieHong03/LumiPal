/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mascot } from "./Mascot";
import { Topic, UserProgress } from "../types";
import { elfinAI } from "../services/geminiService";
import { BookOpen, Sparkles, ListChecks, Info } from "lucide-react";
import { cn } from "../lib/utils";

interface DashboardProps {
  progress: UserProgress;
  onSelectTopic: (topic: Topic) => void;
  onEditProfile: () => void;
  onViewClassInfo?: () => void;
  isEatingPudding?: boolean;
}

export function Dashboard({ progress, onSelectTopic, onEditProfile, onViewClassInfo, isEatingPudding }: DashboardProps) {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMissionsOpen, setIsMissionsOpen] = useState(false);

  const missions = [
    { id: 1, text: "Teach Lumi a new concept", gems: 50, completed: false },
    { id: 2, text: "Complete 5 flashcards", gems: 20, completed: true },
    { id: 3, text: "Visit the Market", gems: 10, completed: true },
    { id: 4, text: "Check your profile", gems: 5, completed: false },
  ];

  useEffect(() => {
    async function load() {
      const generated = await elfinAI.generateTopics(progress.schoolYear, progress.subject);
      setTopics(generated);
      setLoading(false);
    }
    load();
  }, [progress.schoolYear, progress.subject]);

  return (
    <div className="h-full flex flex-col bg-geo-bg overflow-hidden watercolor-bg items-center p-0 md:p-2 lg:p-4">
      <div className="flex-1 w-full max-w-[1200px] flex flex-col relative bg-white/40 backdrop-blur-sm shadow-2xl overflow-hidden md:rounded-[40px] border-4 border-white/60">
        {/* Decorative Blobs */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-geo-blue/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-geo-green/20 rounded-full blur-3xl animate-pulse" />

        {/* Top Header Bar */}
        <header className="h-16 md:h-20 flex items-center justify-between px-6 md:px-8 bg-geo-yellow/30 backdrop-blur-md border-b-4 border-white/60 shrink-0 relative z-10 md:rounded-b-[24px]">
        <div className="flex items-center gap-4">
          <div className="bg-white/80 p-2 px-4 rounded-full wobbly-border-soft border-2 border-geo-border">
            <h1 className="text-xl font-bold italic tracking-tight text-geo-heading font-serif">Hello, {progress.name || 'Teacher'}!</h1>
            <div className="flex items-center gap-2">
              <p className="text-[10px] font-sans opacity-60 uppercase tracking-widest font-bold">
                {progress.schoolYear} • {progress.subject}
              </p>
              <button 
                onClick={onEditProfile}
                className="text-[10px] font-bold text-geo-gold border-b-2 border-geo-yellow-border hover:text-geo-leaf transition-colors uppercase tracking-widest pb-0.5"
              >
                Settings
              </button>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewClassInfo}
            className="bg-white/80 p-3 rounded-full border-4 border-geo-gold flex items-center justify-center shadow-md wobbly-border-soft text-geo-gold relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-geo-gold/10 translate-y-full group-hover:translate-y-0 transition-transform" />
            <Info className="w-6 h-6 relative z-10" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMissionsOpen(true)}
            className="bg-white/80 p-3 rounded-full border-4 border-geo-blue-border flex items-center justify-center shadow-md wobbly-border-soft text-geo-blue-border relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-geo-blue/10 translate-y-full group-hover:translate-y-0 transition-transform" />
            <ListChecks className="w-6 h-6 relative z-10" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-geo-gold rounded-full border-2 border-white animate-pulse" />
          </motion.button>
          
          <div className="bg-white/80 px-6 py-3 rounded-full border-4 border-geo-yellow-border flex items-center gap-3 shadow-md wobbly-border-soft transition-transform hover:scale-105">
            <Sparkles className="w-5 h-5 text-geo-gold" />
            <span className="text-lg font-bold text-geo-text">{progress.currency}</span>
            <span className="text-xs uppercase font-black text-geo-gold tracking-tighter">Gems</span>
          </div>
          <div className="text-geo-heading font-serif italic text-xl px-4 hidden lg:block opacity-50">
            {/* Removed LumiPal Garden */}
          </div>
        </div>
      </header>

      {/* Split Content View */}
      <div className="flex-1 flex flex-col md:flex-row p-4 md:p-6 lg:p-8 gap-4 md:gap-6 overflow-hidden relative z-10">
        {/* Left: AR Preview Area */}
        <div className="flex-[1.3] lg:flex-[1.5] flex flex-col gap-4 min-h-[250px] md:min-h-0">
          <div 
            className="relative flex-1 bg-geo-blue/10 backdrop-blur-[2px] rounded-[24px] md:rounded-[36px] border-[6px] border-white/60 flex items-center justify-center overflow-hidden group shadow-xl"
            style={{ 
              backgroundImage: "url('/home_background.png')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              imageRendering: 'pixelated'
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.4)_0%,transparent_80%)]"></div>
            
            {/* Mascot Visualization - Centered Container */}
            <div className="relative z-10 flex items-center justify-center w-full h-full">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="relative flex items-center justify-center"
              >
                {/* Speech Bubble */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="absolute -top-16 md:-top-20 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md p-3 md:p-4 rounded-full border-4 border-geo-border shadow-xl w-[220px] md:w-[260px] z-20 wobbly-border-soft"
                >
                  <p className="text-xs md:text-sm italic leading-relaxed text-center text-geo-text font-bold font-serif px-2">
                    "Hi {progress.name}! I'm so eager to learn about <span className="text-geo-leaf underline decoration-geo-gold decoration-4">{progress.subject}</span>!"
                  </p>
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-white/90 border-b-4 border-r-4 border-geo-border rotate-45 z-[-1]"></div>
                </motion.div> 

                <Mascot size={300} isEating={isEatingPudding} mascotId={progress.mascotId} className="translate-y-[40px]" />
                <div className="absolute bottom-4 right-4 bg-white px-3 py-1 rounded-full border-2 border-geo-green-border text-xs font-bold text-geo-leaf shadow-sm">
                  {progress.mascotId.charAt(0).toUpperCase() + progress.mascotId.slice(1)}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right: Topic Selection Sidebar */}
        <div className="relative flex-1 flex flex-col overflow-hidden bg-geo-green/10 backdrop-blur-sm rounded-[36px] border-[6px] border-white/60 shadow-xl group">
          <div className="p-4 md:p-6 border-b-4 border-white/40">
            <h2 className="text-[10px] md:text-sm font-black uppercase tracking-[0.3em] text-geo-gold flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-full shadow-sm">
                <BookOpen className="w-4 h-4" />
              </div>
              Topics to teach
            </h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar">
            {/* Class Materials Section */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-geo-gold opacity-60 ml-4">Class Materials</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/40 rounded-full border-2 border-white/60 flex flex-col items-center justify-center text-center gap-2 group cursor-pointer hover:bg-white transition-all overflow-hidden aspect-square">
                  <div className="w-10 h-10 bg-geo-blue/20 rounded-full flex items-center justify-center text-geo-blue group-hover:bg-geo-blue group-hover:text-white transition-colors">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="text-[8px] font-bold text-geo-heading uppercase tracking-tighter truncate w-full px-2">Study Guide.pdf</span>
                </div>
                <div className="p-4 bg-white/40 rounded-full border-2 border-white/60 flex flex-col items-center justify-center text-center gap-2 group cursor-pointer hover:bg-white transition-all overflow-hidden aspect-square">
                  <div className="w-10 h-10 bg-geo-green/20 rounded-full flex items-center justify-center text-geo-green group-hover:bg-geo-green group-hover:text-white transition-colors">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <span className="text-[8px] font-bold text-geo-heading uppercase tracking-tighter truncate w-full px-2">studyguide2.pdf</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-geo-gold opacity-60 ml-4">Topics</h3>
              <div className="space-y-4">
                {loading ? (
                  [1, 2, 3, 4].map(i => (
                    <div key={i} className="h-24 bg-white/40 rounded-full animate-pulse" />
                  ))
                ) : (
                  topics.map((topic, i) => (
                    <motion.div
                      key={topic.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSelectTopic(topic)}
                      className="flex items-center gap-5 p-5 bg-white/60 hover:bg-white rounded-full border-4 border-transparent hover:border-geo-gold/20 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="w-12 h-12 rounded-full bg-geo-gold/10 flex items-center justify-center text-sm font-black text-geo-gold group-hover:bg-geo-gold group-hover:text-white transition-all wobbly-border-soft">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-bold text-geo-heading font-serif italic">{topic.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="px-2 py-0.5 bg-geo-blue/40 rounded-full text-[9px] font-black tracking-tighter text-blue-700/60 uppercase">
                            {topic.difficulty}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      <AnimatePresence>
        {isMissionsOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMissionsOpen(false)}
            className="fixed inset-0 bg-geo-heading/20 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-md w-full rounded-[40px] border-[8px] border-white shadow-2xl overflow-hidden flex flex-col watercolor-bg"
            >
              <div className="p-8 bg-geo-blue/20 border-b-4 border-white/40">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-geo-heading font-serif italic">Daily Tasks</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-geo-gold opacity-60">Complete for extra gems!</p>
                  </div>
                  <div className="bg-white p-3 rounded-2xl wobbly-border-soft shadow-sm">
                    <ListChecks className="w-6 h-6 text-geo-blue" />
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-3">
                {missions.map((m) => (
                  <div 
                    key={m.id}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-3xl border-2 transition-all",
                      m.completed ? "bg-geo-leaf/10 border-geo-leaf/30 opacity-70" : "bg-white border-white shadow-sm"
                    )}
                  >
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center",
                      m.completed ? "bg-geo-leaf border-geo-leaf text-white" : "border-geo-border"
                    )}>
                      {m.completed && <Sparkles className="w-3 h-3" />}
                    </div>
                    <span className={cn(
                      "flex-1 font-bold italic font-serif",
                      m.completed ? "line-through text-geo-heading/60" : "text-geo-heading"
                    )}>
                      {m.text}
                    </span>
                    <div className="flex items-center gap-1 bg-geo-gold/10 px-3 py-1 rounded-full">
                      <Sparkles className="w-3 h-3 text-geo-gold" />
                      <span className="text-xs font-black text-geo-gold">+{m.gems}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t-2 border-white/20">
                <button 
                  onClick={() => setIsMissionsOpen(false)}
                  className="w-full py-4 bg-geo-heading text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Got it!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
