/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Stars, Center, RoundedBox } from "@react-three/drei";
import { SoftButton } from "./common/Button";
import { Topic } from "../types";
import { elfinAI } from "../services/geminiService";
import { Send, ArrowLeft, Lightbulb, Mic, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { cn } from "../lib/utils";

interface TeachingSessionProps {
  topic: Topic;
  mascotId: string;
  onExit: () => void;
  onComplete: (dialogue: string) => void;
}

export function TeachingSession({ topic, mascotId, onExit, onComplete }: TeachingSessionProps) {
  const MASCOT_VISUALS: Record<string, string> = {
    'lumi': "https://lh3.googleusercontent.com/d/1W6932ZqKwiamXMGIN6jxT3_2WRvvXwjI", // High res version
    'koda': "/mascot_1.png",
    'mochi': "/mascot_2.png",
    'pippin': "/mascot_3.png",
    'sage': "/mascot_4.png",
    'bumble': "/mascot_5.png",
    'nilla': "/mascot_6.png",
  };

  const mascotImg = MASCOT_VISUALS[mascotId] || MASCOT_VISUALS['lumi'];
  const [messages, setMessages] = useState<{ role: 'user' | 'elfin', text: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mood, setMood] = useState<'happy' | 'curious' | 'confused' | 'sleepy'>('curious');
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const starters = topic.guidingQuestions && topic.guidingQuestions.length > 0 
    ? topic.guidingQuestions 
    : [
        `I'm so eager to learn about ${topic.title}, can you teach me about it?`,
        `I've heard something about ${topic.title}, but I'm a bit confused. Can you help?`,
        `What is the most interesting part of ${topic.title}?`
      ];

  useEffect(() => {
    setMessages([{ role: 'elfin', text: starters[0] }]);
  }, [topic]);

  const handleSend = async (overrideText?: string) => {
    const textToSend = overrideText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg = textToSend;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const elfinReply = await elfinAI.getElfinResponse(
        topic.title, 
        userMsg, 
        messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', text: m.text }))
      );
      
      if (elfinReply.includes("?") || elfinReply.includes("confused")) setMood('confused');
      else if (elfinReply.includes("Wow") || elfinReply.includes("!") ) setMood('happy');
      else setMood('curious');

      setMessages(prev => [...prev, { role: 'elfin', text: elfinReply }]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E8F5E9', '#FFF9C4', '#E3F2FD', '#A1887F']
    });
    const fullDialogue = messages.map(m => `${m.role}: ${m.text}`).join("\n");
    onComplete(fullDialogue);
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    // In a real implementation, we would call the Web Speech API here
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
      }, 3000);
    }
  };

  const lastElfinMessage = [...messages].reverse().find(m => m.role === 'elfin');

  return (
    <div className="fixed inset-0 bg-geo-bg z-[60] overflow-hidden watercolor-bg">
      {/* Decorative background depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.4)_0%,transparent_80%)]" />

      {/* Floating Header UI */}
      <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start z-10 pointer-events-none">
        <button 
          onClick={onExit}
          className="p-4 bg-white/40 backdrop-blur-md rounded-2xl border-4 border-white shadow-md hover:bg-white transition-all pointer-events-auto wobbly-border-soft group"
        >
          <ArrowLeft className="w-8 h-8 text-geo-heading group-hover:text-geo-gold" />
        </button>

        <div className="flex flex-col items-end gap-4 pointer-events-auto">
          <div className="bg-white/60 backdrop-blur-md p-6 rounded-full border-4 border-white shadow-xl text-right max-w-xs wobbly-border-soft">
            <h3 className="font-bold text-geo-heading font-serif italic text-xl">
              Teaching {topic.title}
            </h3>
            <div className="flex items-center justify-end gap-2 mt-2">
              <Sparkles className="w-4 h-4 text-geo-gold" />
              <p className="text-[10px] uppercase font-black tracking-widest text-geo-gold">
                {messages.filter(m => m.role === 'user').length} lessons shared
              </p>
            </div>
          </div>
          <SoftButton 
            size="lg" 
            variant="accent" 
            onClick={handleFinish} 
            disabled={messages.length < 3} 
            className="shadow-xl px-10 rounded-full border-4 border-white"
          >
            Finish Lesson
          </SoftButton>
        </div>
      </div>

      {/* Mascot & Dialogue Overlay */}
      <div className="absolute inset-x-0 top-[48%] -translate-y-1/2 flex flex-col items-center justify-center pointer-events-none p-4">
        <div className="relative flex flex-col items-center max-w-4xl w-full">
          
          {/* Lumi's Thought Bubble / Current Response */}
          <AnimatePresence mode="wait">
            {lastElfinMessage && (
              <motion.div 
                key={lastElfinMessage.text}
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: 0,
                  rotate: [0, -0.5, 0.5, 0] 
                }}
                exit={{ opacity: 0, scale: 0.9, y: -40 }}
                transition={{
                  rotate: { repeat: Infinity, duration: 6, ease: "easeInOut" }
                }}
                className="absolute -top-36 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-xl rounded-full p-8 shadow-[0_30px_100px_rgba(0,0,0,0.1)] max-w-[320px] md:max-w-[400px] pointer-events-auto z-20 border-[6px] border-geo-border/10 wobbly-border-soft"
              >
                {/* Thick cute tail pointing directly to Lumi's head */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border-r-[6px] border-b-[6px] border-geo-border/10 rotate-45 transform" />
                
                <p className="text-xl md:text-2xl text-geo-heading leading-relaxed font-serif font-black text-center italic px-4">
                  "{lastElfinMessage.text}"
                </p>

                {loading && (
                    <div className="flex justify-center mt-6">
                        <div className="flex gap-2">
                            <motion.div animate={{ y: [0, -8, 0], backgroundColor: ['#D4A017', '#FFF2CC', '#D4A017'] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-2.5 h-2.5 rounded-full" />
                            <motion.div animate={{ y: [0, -8, 0], backgroundColor: ['#D4A017', '#FFF2CC', '#D4A017'] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-2.5 h-2.5 rounded-full" />
                            <motion.div animate={{ y: [0, -8, 0], backgroundColor: ['#D4A017', '#FFF2CC', '#D4A017'] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-2.5 h-2.5 rounded-full" />
                        </div>
                    </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative group">
            {/* Mascot Glow */}
            <div className="absolute inset-0 bg-geo-gold/20 rounded-full blur-[100px] scale-150 animate-pulse opacity-50" />
            
            {/* Large Mascot Illustration */}
            <motion.img 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: mood === 'happy' ? [1, 1.08, 1] : 1,
                opacity: 1,
                rotate: mood === 'curious' ? [-3, 3, -3] : 0,
                y: [0, -15, 0]
              }}
              transition={{
                scale: { repeat: mood === 'happy' ? Infinity : 0, duration: 1 },
                rotate: { repeat: mood === 'curious' ? Infinity : 0, duration: 4, ease: "easeInOut" },
                y: { repeat: Infinity, duration: 5, ease: "easeInOut" }
              }}
              src={mascotImg} 
              alt="LumiPal"
              className="w-[320px] h-[320px] md:w-[480px] md:h-[480px] object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.15)] relative z-10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Bottom Control Bar */}
      <div className="absolute bottom-12 inset-x-0 flex justify-center px-10 z-20">
        <div className="w-full max-w-3xl flex flex-col items-center gap-6">
            
            {/* Input Row */}
            <div className="w-full flex items-center gap-5">
                <button 
                    onClick={toggleListening}
                    className={cn(
                        "w-20 h-20 rounded-3xl flex items-center justify-center transition-all shadow-2xl backdrop-blur-xl border-4 border-white/80 wobbly-border-soft",
                        isListening 
                            ? "bg-red-400 text-white animate-pulse" 
                            : "bg-white/60 text-geo-heading hover:bg-white hover:text-geo-gold scale-100 hover:scale-110"
                    )}
                >
                    <Mic className={cn("w-10 h-10", isListening && "scale-110")} />
                </button>

                <div className="flex-1 relative group transform transition-transform focus-within:scale-[1.02]">
                    <input 
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type your explanation here..."
                        className="w-full h-20 px-10 pr-20 rounded-[32px] bg-white/60 backdrop-blur-xl border-4 border-white/80 focus:bg-white focus:border-geo-gold outline-none transition-all text-geo-heading font-serif italic text-xl shadow-2xl placeholder:opacity-30"
                    />
                    <button 
                        onClick={() => handleSend()}
                        disabled={loading || !input.trim()}
                        className="absolute right-3 top-3 w-14 h-14 rounded-2xl bg-geo-gold flex items-center justify-center text-white disabled:opacity-30 transition-all shadow-lg hover:shadow-gold/20 active:scale-95 group-hover:rotate-6"
                    >
                        <Send className="w-8 h-8" />
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
