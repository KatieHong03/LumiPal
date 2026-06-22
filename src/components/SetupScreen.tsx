/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SoftButton } from "./common/Button";
import { UserProgress } from "../types";
import { cn } from "../lib/utils";
import { ArrowLeft, User, Sparkles, GraduationCap, BookOpen, Check } from "lucide-react";

const YEARS = ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8"];
const SUBJECTS = ["Science", "Math", "History", "Geography", "Art", "Languages"];

const MASCOTS = [
  { id: 'lumi', name: 'Lumi', color: 'bg-blue-100', image: '/chatgpt_image.png' },
  { id: 'koda', name: 'Koda', color: 'bg-green-100', image: '/mascot_1.png' },
  { id: 'mochi', name: 'Mochi', color: 'bg-amber-100', image: '/mascot_2.png' },
  { id: 'pippin', name: 'Pippin', color: 'bg-pink-100', image: '/mascot_3.png' },
  { id: 'sage', name: 'Sage', color: 'bg-emerald-100', image: '/mascot_4.png' },
  { id: 'bumble', name: 'Bumble', color: 'bg-yellow-100', image: '/mascot_5.png' },
  { id: 'nilla', name: 'Nilla', color: 'bg-orange-100', image: '/mascot_6.png' },
];

interface SetupScreenProps {
  onComplete: (progress: UserProgress) => void;
  initialValues?: { name: string; mascotId: string; year: string; subject: string };
}

export function SetupScreen({ onComplete, initialValues }: SetupScreenProps) {
  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState({ 
    name: initialValues?.name || "", 
    mascotId: initialValues?.mascotId || "lumi",
    year: initialValues?.year || "", 
    subject: initialValues?.subject || "" 
  });

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete({
        name: selection.name,
        mascotId: selection.mascotId,
        schoolYear: selection.year,
        subject: selection.subject,
        currency: 999, // Starting currency
        inventory: [],
        savedFlashcards: []
      });
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const generateRandomName = () => {
    const names = ['Sparkle', 'Lumi', 'Nova', 'Echo', 'Starlight', 'Sage', 'Sky', 'River', 'Willow', 'Dawn', 'Atlas', 'Cloud', 'Sunny', 'Pip', 'Zest', 'Misty'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    setSelection({ ...selection, name: randomName });
  };

  const isNextDisabled = () => {
    if (step === 0) return !selection.name.trim();
    if (step === 1) return !selection.mascotId;
    if (step === 2) return !selection.year;
    if (step === 3) return !selection.subject;
    return false;
  };

  const stepInfo = [
    { title: "What's your name?", subtitle: "Let's get to know you", icon: <User className="w-6 h-6 text-geo-gold" /> },
    { title: "Choose your pal", subtitle: "Pick a companion for your journey", icon: <Sparkles className="w-6 h-6 text-geo-gold" /> },
    { title: "Your school year", subtitle: "Where are you in your studies?", icon: <GraduationCap className="w-6 h-6 text-geo-gold" /> },
    { title: "Specialized field", subtitle: "What are we teaching today?", icon: <BookOpen className="w-6 h-6 text-geo-gold" /> },
  ];

  return (
    <div className="min-h-screen bg-geo-bg p-8 flex items-center justify-center w-full relative overflow-hidden">
      {/* Playful background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-geo-yellow rounded-full blur-[100px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-geo-blue rounded-full blur-[100px] opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('/home_background.png')] bg-cover bg-center opacity-10 pointer-events-none" />

      <motion.div 
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl w-full bg-geo-yellow/40 backdrop-blur-xl p-8 md:p-12 rounded-[48px] border-[10px] border-white/60 soft-shadow relative z-10 watercolor-bg overflow-hidden"
      >
        <div className="flex items-center gap-4 mb-6">
          {step > 0 && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleBack}
              className="p-2 rounded-xl bg-white/50 hover:bg-white border-2 border-geo-border transition-all"
            >
              <ArrowLeft className="w-6 h-6 text-geo-text" />
            </motion.button>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-sans font-black uppercase tracking-[0.4em] text-geo-gold opacity-60">Step {step + 1} of 4</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-geo-heading font-serif italic leading-tight">
              {stepInfo[step].title}
            </h1>
          </div>
        </div>
        
        <div className="min-h-[300px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="relative z-20"
            >
              {step === 0 && (
                <div className="space-y-8 py-4">
                  <p className="text-xl md:text-2xl text-geo-text font-serif italic opacity-80 italic">"LumiPal is excited to meet its new teacher! How should we call you?"</p>
                  <div className="relative group">
                    <input
                      autoFocus
                      type="text"
                      value={selection.name}
                      onChange={(e) => setSelection({ ...selection, name: e.target.value })}
                      placeholder="Your name..."
                      className="w-full p-6 text-3xl font-serif italic bg-white/60 rounded-[32px] border-4 border-dashed border-geo-border focus:border-geo-gold focus:bg-white outline-none transition-all placeholder:opacity-20 shadow-inner"
                    />
                    <motion.button
                      whileHover={{ scale: 1.2, rotate: 0 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={generateRandomName}
                      type="button"
                      className="absolute -top-3 -right-3 w-14 h-14 bg-geo-gold rounded-full flex items-center justify-center text-white rotate-12 hover:rotate-0 transition-all shadow-lg z-30"
                    >
                      <Sparkles className="w-6 h-6" />
                    </motion.button>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="grid grid-cols-3 gap-4 max-h-[380px] overflow-y-auto px-4 pr-2 custom-scrollbar py-2">
                  {MASCOTS.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setSelection({ ...selection, mascotId: m.id })}
                      className={cn(
                        "p-4 rounded-[40px] border-4 text-center transition-all group relative",
                        selection.mascotId === m.id 
                          ? "border-geo-gold bg-white shadow-lg scale-105" 
                          : "border-white/40 bg-white/20 hover:bg-white/40 hover:border-geo-border"
                      )}
                    >
                      <div className={cn(
                        "w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full mb-3 flex items-center justify-center overflow-hidden transition-all border-4 shadow-sm",
                        selection.mascotId === m.id ? "border-geo-gold bg-white scale-110" : "border-white bg-white/30",
                        m.color
                      )}>
                         <img src={m.image} alt={m.name} className="w-16 h-16 sm:w-24 sm:h-24 object-contain drop-shadow-sm" />
                      </div>
                      <span className="font-bold font-serif italic text-lg text-geo-heading">{m.name}</span>
                      {selection.mascotId === m.id && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-4 right-4 bg-geo-gold text-white p-1.5 rounded-full shadow-md z-30"
                        >
                          <Check className="w-4 h-4" />
                        </motion.div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {step === 2 && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {YEARS.map(y => (
                    <button
                      key={y}
                      onClick={() => setSelection({ ...selection, year: y })}
                      className={cn(
                        "p-4 rounded-[32px] border-4 transition-all font-bold uppercase tracking-widest text-lg h-24 flex items-center justify-center text-center shadow-sm",
                        selection.year === y 
                          ? "border-geo-gold bg-white text-geo-gold scale-105 shadow-md" 
                          : "border-white/50 bg-white/20 text-geo-text opacity-60 hover:opacity-100 hover:bg-white/40"
                      )}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              )}

              {step === 3 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-4 max-h-[300px] overflow-y-auto">
                  {SUBJECTS.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelection({ ...selection, subject: s })}
                      className={cn(
                        "p-6 rounded-[40px] border-4 transition-all font-bold uppercase tracking-widest text-lg h-24 shadow-sm flex items-center justify-center gap-3",
                        selection.subject === s 
                          ? "border-geo-gold bg-white text-geo-gold scale-105 shadow-md" 
                          : "border-white/50 bg-white/20 text-geo-text opacity-60 hover:opacity-100 hover:bg-white/40"
                      )}
                    >
                      <BookOpen className={cn("w-4 h-4", selection.subject === s ? "text-geo-gold" : "text-geo-text opacity-40")} />
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-between items-center relative z-20">
          <div className="flex gap-2">
            {[0, 1, 2, 3].map(i => (
              <div 
                key={i}
                className={cn(
                  "h-2 transition-all duration-500 rounded-full",
                  step === i ? "w-10 bg-geo-gold" : "w-2 bg-geo-border/50"
                )} 
              />
            ))}
          </div>
          <SoftButton 
            onClick={handleNext}
            disabled={isNextDisabled()}
            variant="accent"
            size="lg"
            className="px-12 py-6 text-xl rounded-[32px] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            {step < 3 ? "Next" : (initialValues ? "Keep Changes" : "Let's Go!")}
          </SoftButton>
        </div>
      </motion.div>
    </div>
  );
}
