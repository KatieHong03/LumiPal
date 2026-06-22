/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flashcard } from "../types";
import { BookOpen, ChevronRight, X, Layers, Sparkles } from "lucide-react";
import { FlashcardsReview } from "./FlashcardsReview";
import { SoftButton } from "./common/Button";

interface PracticeProps {
  savedCards: Flashcard[];
  mascotId: string;
  onClose: () => void;
}

export function Practice({ savedCards, mascotId, onClose }: PracticeProps) {
  const [selectedGroup, setSelectedGroup] = useState<Flashcard[] | null>(null);

  // Group cards by subject, then by topic
  const subjectGroups = savedCards.reduce((acc, card) => {
    const subject = card.subject || 'General';
    const topic = card.topicTitle || 'Misc';
    
    if (!acc[subject]) {
      acc[subject] = {};
    }
    
    if (!acc[subject][topic]) {
      acc[subject][topic] = [];
    }
    
    acc[subject][topic].push(card);
    return acc;
  }, {} as Record<string, Record<string, Flashcard[]>>);

  return (
    <div className="h-full bg-geo-bg overflow-hidden watercolor-bg relative flex flex-col items-center">
      {/* Decorative Blobs */}
      <div className="absolute top-10 right-20 w-64 h-64 bg-geo-yellow/20 rounded-full blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-geo-blue/10 rounded-full blur-3xl animate-float-medium pointer-events-none" />

      <header className="flex justify-between items-center mb-6 mt-6 relative z-10 w-full max-w-5xl px-8">
        <div className="bg-white/60 p-3 px-5 rounded-full border-4 border-white shadow-sm wobbly-border-soft backdrop-blur-md">
          <h2 className="text-3xl font-bold text-geo-heading font-serif italic">Review Vault</h2>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-geo-gold opacity-60 mt-1">Your taught knowledge, by course</p>
        </div>
        <button onClick={onClose} className="w-12 h-12 bg-white/60 hover:bg-white rounded-full border-4 border-white shadow-md flex items-center justify-center transition-all hover:rotate-90 group">
          <X className="w-6 h-6 text-geo-heading group-hover:text-geo-gold" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto w-full max-w-5xl px-8 custom-scrollbar relative z-10 pb-10">
        {Object.keys(subjectGroups).length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-40">
            <div className="p-8 bg-white/40 rounded-full border-4 border-dashed border-geo-border animate-float-slow">
              <Layers className="w-20 h-20 text-geo-border" />
            </div>
            <p className="text-2xl font-serif italic text-geo-heading italic">"Your vault is empty... Let's go teach LumiPal something!"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(subjectGroups).map(([subject, topics], sIdx) => (
              <div key={subject} className="contents">
                <div className="col-span-full flex items-center gap-4 mt-4 first:mt-0">
                  <h3 className="px-6 py-2 bg-geo-gold text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-md border-4 border-white/40">
                    {subject}
                  </h3>
                  <div className="h-[2px] flex-1 bg-white/40 rounded-full"></div>
                </div>

                {Object.entries(topics).map(([topic, cards], tIdx) => (
                  <motion.div
                    key={topic}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (sIdx * 0.1) + (tIdx * 0.05) }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedGroup(cards)}
                    className="bg-white/60 backdrop-blur-md rounded-[32px] p-6 border-[6px] border-white/80 hover:border-geo-gold/40 shadow-lg cursor-pointer group relative overflow-hidden transition-all h-[240px]"
                  >
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex items-center gap-2 mb-3 opacity-40 font-black text-[9px] uppercase tracking-widest text-geo-gold">
                        <BookOpen className="w-3 h-3" /> Topic
                      </div>
                      
                      <h4 className="text-xl font-bold text-geo-heading font-serif italic mb-1 leading-tight group-hover:text-geo-gold transition-colors line-clamp-2">
                        {topic}
                      </h4>

                      <div className="text-[9px] font-black text-geo-text/30 uppercase tracking-[0.1em]">
                        {cards[0].timestamp ? new Date(cards[0].timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'Recently'}
                      </div>

                      <div className="mt-auto flex items-end justify-between">
                        <div className="space-y-1">
                          <div className="px-3 py-1 bg-geo-green/20 text-geo-leaf rounded-xl text-[10px] font-black uppercase tracking-widest border-2 border-geo-green-border/20">
                            {cards.length} Cards
                          </div>
                        </div>
                        <div className="w-10 h-10 rounded-[16px] bg-white border-2 border-geo-border group-hover:border-geo-gold group-hover:text-geo-gold transition-all shadow-sm flex items-center justify-center wobbly-border-soft">
                          <ChevronRight className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedGroup && (
          <div className="fixed inset-0 z-[100]">
            <FlashcardsReview 
              cards={selectedGroup} 
              mascotId={mascotId}
              onComplete={() => setSelectedGroup(null)}
              onExit={() => setSelectedGroup(null)}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
