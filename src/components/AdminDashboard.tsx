/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SoftButton } from "./common/Button";
import { X, Users, Upload, Plus, Trash2, Heart, Sparkles, ChevronRight, Check } from "lucide-react";
import { cn } from "../lib/utils";

interface AdminDashboardProps {
  onClose: () => void;
  isReadOnly?: boolean;
}

export function AdminDashboard({ onClose, isReadOnly = false }: AdminDashboardProps) {
  const [schoolName, setSchoolName] = useState(() => localStorage.getItem('lumipal_admin_schoolName') || "");
  const [className, setClassName] = useState(() => localStorage.getItem('lumipal_admin_className') || "");
  const [groups, setGroups] = useState<string[]>(() => {
    const saved = localStorage.getItem('lumipal_admin_groups');
    return saved ? JSON.parse(saved) : ["Student 1", "Student 2"];
  });

  const saveSchoolName = (name: string) => {
    setSchoolName(name);
    localStorage.setItem('lumipal_admin_schoolName', name);
  };
  const [newGroupName, setNewGroupName] = useState("");
  const saveClassName = (name: string) => {
    setClassName(name);
    localStorage.setItem('lumipal_admin_className', name);
  };

  const addGroup = () => {
    if (newGroupName.trim()) {
      const newGroups = [...groups, newGroupName.trim()];
      setGroups(newGroups);
      localStorage.setItem('lumipal_admin_groups', JSON.stringify(newGroups));
      setNewGroupName("");
    }
  };

  const removeGroup = (index: number) => {
    const newGroups = groups.filter((_, i) => i !== index);
    setGroups(newGroups);
    localStorage.setItem('lumipal_admin_groups', JSON.stringify(newGroups));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-geo-heading/40 backdrop-blur-md z-[80] flex items-center justify-center p-4 lg:p-10"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white w-full max-w-5xl h-full max-h-[90vh] rounded-[48px] border-[10px] border-white/60 soft-shadow flex flex-col overflow-hidden relative watercolor-bg"
      >
        {/* Header */}
        <header className="p-6 md:p-8 border-b-4 border-white/40 bg-geo-yellow/40 backdrop-blur-sm relative z-10 flex flex-col md:flex-row justify-between items-center gap-4 shrink-0">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-white/80 rounded-2xl wobbly-border-soft border-2 border-geo-border shadow-md">
                <Users className="w-8 h-8 text-geo-gold" />
             </div>
             <div>
                <h2 className="text-2xl font-bold text-geo-heading font-serif italic">
                  {isReadOnly ? "Class Information" : "Teacher Controls"}
                </h2>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-geo-gold opacity-60">
                  {isReadOnly ? "View class details & materials" : "Manage your class & AI settings"}
                </p>
             </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-3 bg-white/60 hover:bg-white rounded-xl border-2 border-geo-border transition-all hover:rotate-90 shadow-sm"
          >
            <X className="w-6 h-6 text-geo-heading" />
          </button>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar">
          
          {/* Section: Class Identity */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-geo-gold text-white flex items-center justify-center text-[10px] font-black">1</span>
              <h3 className="text-xl font-bold text-geo-heading font-serif italic">Class Information</h3>
            </div>
            
            <div className="bg-white/40 p-6 rounded-[32px] border-4 border-white box-border shadow-sm space-y-6">
              <div>
                <label className="block text-[8px] font-black uppercase tracking-[0.3em] text-geo-gold mb-2 ml-2">School Name</label>
                {isReadOnly ? (
                  <div className="w-full p-4 text-xl font-serif italic bg-white/60 rounded-[24px] border-4 border-white shadow-inner">
                    {schoolName || "No school specified"}
                  </div>
                ) : (
                  <input 
                    type="text" 
                    value={schoolName}
                    onChange={(e) => saveSchoolName(e.target.value)}
                    placeholder="Enter School Name"
                    className="w-full p-4 text-xl font-serif italic bg-white/60 rounded-[24px] border-4 border-dashed border-geo-border focus:border-geo-gold focus:bg-white outline-none transition-all placeholder:opacity-20"
                  />
                )}
              </div>
              <div>
                <label className="block text-[8px] font-black uppercase tracking-[0.3em] text-geo-gold mb-2 ml-2">Class Name</label>
                {isReadOnly ? (
                  <div className="w-full p-4 text-xl font-serif italic bg-white/60 rounded-[24px] border-4 border-white shadow-inner">
                    {className || "No class name specified"}
                  </div>
                ) : (
                  <input 
                    type="text" 
                    value={className}
                    onChange={(e) => saveClassName(e.target.value)}
                    placeholder="Enter Class Name (e.g., Sunshine 2A)"
                    className="w-full p-4 text-xl font-serif italic bg-white/60 rounded-[24px] border-4 border-dashed border-geo-border focus:border-geo-gold focus:bg-white outline-none transition-all placeholder:opacity-20"
                  />
                )}
              </div>
            </div>
          </section>

          {/* Section: Students */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-geo-gold text-white flex items-center justify-center text-sm font-black">2</span>
              <h3 className="text-2xl font-bold text-geo-heading font-serif italic">Student List</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/40 p-10 rounded-[40px] border-4 border border-white box-border shadow-sm">
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-geo-gold mb-6 ml-2">Class Roster</label>
                
                {!isReadOnly && (
                  <div className="flex gap-4 mb-8">
                    <input 
                      type="text" 
                      value={newGroupName}
                      onChange={(e) => setNewGroupName(e.target.value)}
                      placeholder="Student Name..."
                      className="flex-1 p-5 text-xl font-serif italic bg-white/60 rounded-[28px] border-4 border-white focus:border-geo-gold outline-none transition-all"
                    />
                    <button 
                      onClick={addGroup}
                      className="p-5 bg-geo-gold text-white rounded-[28px] shadow-lg hover:scale-110 active:scale-95 transition-all"
                    >
                      <Plus className="w-8 h-8" />
                    </button>
                  </div>
                )}

                <div className="space-y-3">
                  {groups.map((group, i) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      key={i} 
                      className="flex items-center justify-between p-5 bg-white rounded-[28px] border-2 border-geo-border group"
                    >
                      <span className="font-bold text-geo-heading italic text-xl">{group}</span>
                      {!isReadOnly && (
                        <button 
                          onClick={() => removeGroup(i)}
                          className="p-2 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      )}
                    </motion.div>
                  ))}
                  {groups.length === 0 && (
                    <div className="p-8 text-center opacity-30 italic font-serif">No students added yet</div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex-1 bg-geo-blue/10 p-10 rounded-[40px] border-4 border-dashed border-geo-blue-border flex flex-col items-center justify-center text-center space-y-4">
                   <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-geo-blue-border shadow-md">
                      <Users className="w-10 h-10" />
                   </div>
                   <h4 className="text-xl font-bold text-blue-900 font-serif italic">Student AI Customization</h4>
                   <p className="text-xs font-bold leading-relaxed opacity-60 text-blue-900 uppercase tracking-widest">Enable unique LumiPal traits per student to encourage diverse learning paths.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Materials */}
          <section className="space-y-6">
             <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-geo-gold text-white flex items-center justify-center text-sm font-black">3</span>
              <h3 className="text-2xl font-bold text-geo-heading font-serif italic">Material Hub</h3>
            </div>

            <div className={cn(
              "p-12 rounded-[50px] border-[6px] transition-all flex flex-col md:flex-row items-center gap-12 bg-white/60 border-white shadow-xl"
            )}>
              <div className="flex-1 space-y-4">
                 <h4 className="text-3xl font-bold text-geo-heading font-serif italic">
                   {isReadOnly ? "Learning Materials" : "Upload Materials"}
                 </h4>
                 <p className="text-base text-geo-text opacity-70 leading-relaxed font-serif italic">
                   {isReadOnly 
                    ? "Explore the curriculum documents provided by your teacher to help LumiPal learn better."
                    : "Upload PDFs or lesson images for LumiPal to digest into study guides and flashcards."
                   }
                  </p>
                 
                 {!isReadOnly && (
                   <div className="pt-4">
                      <button 
                        className="px-10 py-5 rounded-[32px] font-black uppercase tracking-widest text-xs transition-all shadow-xl bg-geo-gold text-white border-4 border-white hover:scale-105"
                      >
                        Choose Files
                      </button>
                   </div>
                 )}
              </div>

              <div className={cn(
                "w-full md:w-80 aspect-square rounded-[40px] border-4 border-dashed flex flex-col items-center justify-center gap-4 transition-all overflow-hidden relative group",
                isReadOnly ? "border-stone-200 bg-stone-50" : "border-geo-gold/40 bg-white"
              )}>
                 {isReadOnly ? (
                    <div className="flex flex-col items-center opacity-30 italic text-sm">
                      <BookOpen className="w-12 h-12 mb-2" />
                      <span>Viewing Mode</span>
                    </div>
                 ) : (
                   <>
                    <Upload className="w-16 h-16 text-geo-gold" />
                    <span className="text-xs font-black uppercase tracking-widest text-geo-text">Drop Files Here</span>
                    <div className="absolute inset-0 bg-geo-gold/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <Plus className="w-12 h-12 text-geo-gold" />
                    </div>
                   </>
                 )}
              </div>
            </div>
          </section>

        </div>

        {/* Footer info */}
        <footer className="p-8 bg-white/20 text-center relative z-10 border-t-2 border-white/20">
            <div className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-geo-gold">
               <Heart className="w-3 h-3 fill-geo-gold" /> Managed by Class Admin
            </div>
        </footer>
      </motion.div>
    </motion.div>
  );
}

function BookOpen(props: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
