/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SoftButton } from "./common/Button";
import { Flashcard } from "../types";
import { Mascot } from "./Mascot";
import { CheckCircle, ArrowRight, RotateCcw, Home, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

interface FlashcardsReviewProps {
  cards: Flashcard[];
  mascotId: string;
  onComplete: (earned: number) => void;
  onExit: () => void;
}

export function FlashcardsReview({ cards, mascotId, onComplete, onExit }: FlashcardsReviewProps) {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const handleNext = () => {
    if (index < cards.length - 1) {
      setIndex(index + 1);
      setIsFlipped(false);
    } else {
      setIsFinished(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const currentCard = cards[index];

  if (isFinished) {
    const mascotName = mascotId.charAt(0).toUpperCase() + mascotId.slice(1);
    return (
      <div className="fixed inset-0 bg-white/90 backdrop-blur-md z-[60] flex items-center justify-center p-8">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-6 max-w-md bg-white p-12 rounded-[40px] geo-border soft-shadow"
        >
          <div className="w-24 h-24 bg-geo-green rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-geo-green-border overflow-hidden">
            <Mascot mascotId={mascotId} size={80} />
          </div>
          <h2 className="text-3xl font-bold text-geo-heading font-serif italic">Session Complete!</h2>
          <p className="text-geo-text opacity-70">You taught {mascotName} so well! They've learned a lot and your own knowledge is now solid as a rock.</p>
          <div className="bg-geo-yellow p-4 rounded-2xl geo-border font-bold text-xl text-geo-gold flex items-center justify-center gap-2">
            Earned: <Sparkles className="w-6 h-6" /> 100 Gems
          </div>
          <SoftButton onClick={() => onComplete(100)} className="w-full" variant="accent">
            Back to Dashboard
          </SoftButton>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-geo-bg/80 backdrop-blur-sm z-[60] flex flex-col items-center justify-center p-8">
      {onExit && (
        <button 
          onClick={onExit}
          className="absolute top-8 left-8 w-12 h-12 bg-white rounded-2xl geo-border flex items-center justify-center text-geo-text hover:bg-geo-bg transition-colors shadow-sm z-70"
          title="Return Home"
        >
          <Home className="w-6 h-6" />
        </button>
      )}
      <div className="w-full max-w-2xl text-center mb-12">
        <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-geo-gold mb-3">Review Stack</h3>
        <h2 className="text-3xl font-bold text-geo-heading font-serif italic">Solidifying Your Teaching</h2>
        <p className="mt-2 text-xs font-bold uppercase tracking-widest text-geo-text opacity-40">Card {index + 1} of {cards.length}</p>
      </div>

      <div 
        className="w-full max-w-lg aspect-[4/3] relative perspective-1000 cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Card Stack Effect */}
        <div className="absolute inset-0 bg-white rounded-[32px] border-2 border-geo-border rotate-3 shadow-sm opacity-50"></div>
        <div className="absolute inset-0 bg-white rounded-[32px] border-2 border-geo-border -rotate-2 shadow-sm opacity-80"></div>

        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-full h-full relative z-10"
        >
          {/* Front: Question */}
          <div className="absolute inset-0 bg-white rounded-[32px] border-2 border-geo-border p-12 flex flex-col items-center justify-center text-center backface-hidden soft-shadow">
            <span className="text-[10px] uppercase tracking-[0.3em] text-geo-gold font-bold mb-6">Question</span>
            <p className="text-xl text-geo-heading font-serif leading-relaxed italic">{currentCard.question}</p>
            <p className="mt-12 text-[10px] text-stone-300 uppercase tracking-widest font-bold flex items-center gap-2">
              <RotateCcw className="w-3 h-3" /> Click to reveal
            </p>
          </div>

          {/* Back: Answer */}
          <div 
            className="absolute inset-0 bg-geo-green rounded-[32px] border-2 border-geo-green-border p-12 flex flex-col items-center justify-center text-center backface-hidden soft-shadow"
            style={{ transform: "rotateY(180deg)" }}
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-geo-leaf font-bold mb-6">Discovery</span>
            <p className="text-xl text-geo-heading font-serif leading-relaxed italic">{currentCard.answer}</p>
            <p className="mt-8 text-[10px] uppercase tracking-widest text-geo-leaf font-bold">Perfect memory!</p>
          </div>
        </motion.div>
      </div>

      <div className="mt-16">
        <SoftButton 
            disabled={!isFlipped} 
            onClick={handleNext}
            variant="accent"
            size="lg"
            className={!isFlipped ? "opacity-50" : ""}
        >
          {index < cards.length - 1 ? "Next Card" : "Complete Review"} <ArrowRight className="inline ml-2 w-5 h-5" />
        </SoftButton>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
}
