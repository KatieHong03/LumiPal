/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { UserProgress } from "../types";
import { SoftButton } from "./common/Button";
import { Trophy, Calendar, CheckCircle2, TrendingUp, Clock, Target, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProfileProps {
  progress: UserProgress;
  onClose: () => void;
}

const DASHBOARD_DATA = [
  { name: 'Mon', sessions: 2 },
  { name: 'Tue', sessions: 5 },
  { name: 'Wed', sessions: 3 },
  { name: 'Thu', sessions: 7 },
  { name: 'Fri', sessions: 4 },
  { name: 'Sat', sessions: 8 },
  { name: 'Sun', sessions: 6 },
];

export function Profile({ progress, onClose }: ProfileProps) {
  const missions = [
    { id: 1, text: "Complete one teaching session", completed: true },
    { id: 2, text: "Review 5 flashcards", completed: true },
    { id: 3, text: "Earn 50 gems", completed: progress.currency >= 50 },
    { id: 4, text: "Teach Lumi a new concept", completed: false },
  ];

  const stats = [
    { label: "Gems Earned Today", value: "85", icon: <Sparkles className="w-5 h-5 text-geo-gold" />, color: "text-geo-gold" },
    { label: "Lessons Taught", value: "12", icon: <Trophy className="w-5 h-5" />, color: "text-geo-gold" },
    { label: "Knowledge Points", value: "1,240", icon: <TrendingUp className="w-5 h-5" />, color: "text-geo-leaf" },
    { label: "Study Streak", value: "5 Days", icon: <Calendar className="w-5 h-5" />, color: "text-geo-gold" },
  ];

  return (
    <div className="h-full bg-geo-bg overflow-hidden relative p-4 md:p-6 watercolor-bg">
      <div className="max-w-[1200px] mx-auto h-full flex flex-col space-y-4">
        
        <header className="flex justify-between items-center bg-white/60 p-4 px-6 rounded-[28px] border-4 border-white shadow-xl backdrop-blur-md shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-full border-4 border-geo-gold p-1 shadow-md">
              <img src="/chatgpt_image.png" alt="Profile" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-serif italic text-geo-heading">My Profile</h1>
              <p className="text-xs text-geo-text opacity-70">Visualization of your learning progress and mission completion</p>
            </div>
          </div>
          <SoftButton onClick={onClose} variant="secondary" size="sm">Back to Dashboard</SoftButton>
        </header>

        <div className="flex-1 flex flex-col space-y-4 overflow-hidden">
          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 shrink-0">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white/80 p-2 rounded-[20px] border-4 border-white shadow-sm flex flex-col items-center text-center space-y-1"
              >
                <div className={`${stat.color} p-1.5 bg-white rounded-full shadow-inner border-2 border-geo-border`}>
                  {stat.icon}
                </div>
                <div className="text-base font-black text-geo-heading leading-none">{stat.value}</div>
                <div className="text-[7px] font-black uppercase tracking-widest opacity-40">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Side-by-Side Content */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden h-full">
            {/* Learning History */}
            <div className="bg-white/80 p-4 rounded-[28px] border-4 border-white shadow-md flex flex-col overflow-hidden h-full">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold font-serif italic text-geo-heading">Learning History</h2>
                <div className="text-[9px] font-black text-geo-gold uppercase tracking-widest">Last 7 Days</div>
              </div>
              <div className="flex-1 min-h-[120px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={DASHBOARD_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: '16px', 
                        border: '2px solid #EEE', 
                        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                        fontFamily: 'serif',
                        fontSize: '12px',
                        fontStyle: 'italic'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="sessions" 
                      stroke="#D4AF37" 
                      strokeWidth={4} 
                      dot={{ fill: '#D4AF37', r: 5, strokeWidth: 2, stroke: '#FFF' }}
                      activeDot={{ r: 7, strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Daily Missions */}
            <div className="bg-geo-gold/10 p-4 rounded-[28px] border-4 border-geo-gold/20 shadow-lg flex flex-col space-y-3 overflow-hidden h-full">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-geo-gold" />
                <h2 className="text-lg font-bold font-serif italic text-geo-heading">Daily Missions</h2>
              </div>
              
              <div className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
                {missions.map((mission) => (
                  <div 
                    key={mission.id}
                    className={`p-3 rounded-xl border-2 transition-all flex items-center gap-2 ${
                      mission.completed 
                        ? 'bg-geo-leaf/10 border-geo-leaf/30' 
                        : 'bg-white/60 border-white'
                    }`}
                  >
                    <div className={`${mission.completed ? 'text-geo-leaf' : 'text-gray-300'}`}>
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-bold ${mission.completed ? 'text-geo-leaf line-through opacity-60' : 'text-geo-text'}`}>
                      {mission.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="shrink-0 bg-white/40 p-3 rounded-[20px] border-2 border-white/60 text-center">
                <div className="text-[8px] font-black text-geo-gold uppercase tracking-[0.2em] mb-1">Weekly Reward</div>
                <div className="flex items-center justify-center gap-1 mb-1.5">
                   {[1, 2, 3, 4, 5, 6, 7].map(day => (
                     <div key={day} className={`w-1.5 h-1.5 rounded-full ${day <= 5 ? 'bg-geo-gold' : 'bg-white border-2 border-geo-gold/30'}`} />
                   ))}
                </div>
                <p className="text-[7px] font-bold text-geo-text opacity-60">Earn a gift in 2 days!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
