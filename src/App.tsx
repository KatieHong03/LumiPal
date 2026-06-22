/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { SetupScreen } from './components/SetupScreen';
import { Dashboard } from './components/Dashboard';
import { TeachingSession } from './components/TeachingSession';
import { FlashcardsReview } from './components/FlashcardsReview';
import { Market } from './components/Market';
import { Practice } from './components/Practice';
import { StudyCompanion } from './components/StudyCompanion';
import { AdminDashboard } from './components/AdminDashboard';
import { LandingScreen } from './components/LandingScreen';
import { Profile } from './components/Profile';
import { ARLesson } from './components/ARLesson';
import { Topic, UserProgress, ViewState, Flashcard, MarketItem } from './types';
import { elfinAI } from './services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck as AdminIcon } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [progress, setProgress] = useState<UserProgress | null>(() => {
    const saved = localStorage.getItem('lumipal_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved progress', e);
      }
    }
    return null;
  });

  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [sessionCards, setSessionCards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(false);

  // Persistence effect
  useEffect(() => {
    if (progress) {
      localStorage.setItem('lumipal_progress', JSON.stringify(progress));
    }
  }, [progress]);

  const handleSetupComplete = (newProgress: UserProgress) => {
    setProgress(prev => prev ? {
      ...prev,
      name: newProgress.name,
      mascotId: newProgress.mascotId,
      schoolYear: newProgress.schoolYear,
      subject: newProgress.subject
    } : newProgress);
    setView('dashboard');
  };

  const handleTopicSelect = (topic: Topic) => {
    setSelectedTopic(topic);
    setView('lesson');
  };

  const handleLessonComplete = () => {
    if (!selectedTopic || !progress) return;
    
    const newTopicCard: Flashcard = {
      topicTitle: selectedTopic.title,
      subject: progress.subject,
      question: `What is the main concept of ${selectedTopic.title}?`,
      answer: selectedTopic.description,
      timestamp: Date.now()
    };

    // Preset cards for display (Grade 1 Math example)
    const presetCards: Flashcard[] = (progress.schoolYear === "Grade 1" && progress.subject === "Math" && (!progress.savedFlashcards || progress.savedFlashcards.length === 0)) ? [
      { topicTitle: "Counting to 100", subject: "Math", question: "What number comes after 29?", answer: "30", timestamp: Date.now() },
      { topicTitle: "Counting to 100", subject: "Math", question: "Count by 10s: 10, 20, 30...", answer: "40, 50, 60, 70, 80, 90, 100", timestamp: Date.now() },
      { topicTitle: "Counting to 100", subject: "Math", question: "Is 45 greater than 54?", answer: "No, 54 is larger than 45.", timestamp: Date.now() }
    ] : [];

    setProgress({
      ...progress,
      savedFlashcards: [...(progress.savedFlashcards || []), ...presetCards, newTopicCard]
    });
    
    setView('practice'); // Redirect directly to Review Vault
    setSelectedTopic(null);
  };

  const handleTeachingComplete = async (dialogue: string) => {
    if (!selectedTopic) return;
    setLoading(true);
    try {
      const cards = await elfinAI.generateStudyGuide(selectedTopic.title, dialogue);
      setSessionCards(cards);
      setView('review');
    } catch (err) {
      console.error(err);
      setView('dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleReviewComplete = (earned: number) => {
    if (progress) {
      const newSavedCards: Flashcard[] = sessionCards.map(card => ({
        ...card,
        topicTitle: selectedTopic?.title,
        subject: progress.subject,
        timestamp: Date.now()
      }));

      setProgress({
        ...progress,
        currency: progress.currency + earned,
        savedFlashcards: [...(progress.savedFlashcards || []), ...newSavedCards]
      });
    }
    setView('dashboard');
    setSelectedTopic(null);
    setSessionCards([]);
  };

  const handleMarketBuy = (item: MarketItem) => {
    if (!progress) return;
    if (progress.currency >= item.price) {
      setProgress({
        ...progress,
        currency: progress.currency - item.price,
        inventory: [...progress.inventory, item.id]
      });
    }
  };

  const [isEatingPudding, setIsEatingPudding] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminEditMode, setIsAdminEditMode] = useState(false);

  const handleApplyItem = (itemId: string) => {
    if (!progress) return;
    const itemIndex = progress.inventory.indexOf(itemId);
    if (itemIndex > -1) {
      const newInventory = [...progress.inventory];
      newInventory.splice(itemIndex, 1);
      setProgress({
        ...progress,
        inventory: newInventory
      });

      // Special behavior for Pudding
      if (itemId === '8') {
        setIsEatingPudding(true);
        setTimeout(() => {
          setIsEatingPudding(false);
        }, 15000);
      }
    }
  };

  return (
    <main className="w-full h-screen flex flex-col overflow-hidden bg-geo-bg">
      <div className="flex-1 relative overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <LandingScreen 
              key="landing"
              onBegin={() => setView('setup')}
              onAdmin={() => {
                setIsAdminEditMode(true);
                setIsAdminOpen(true);
              }}
            />
          )}

          {view === 'setup' && (
            <SetupScreen 
              key="setup" 
              onComplete={handleSetupComplete} 
              initialValues={progress ? { 
                name: progress.name, 
                mascotId: progress.mascotId, 
                year: progress.schoolYear, 
                subject: progress.subject 
              } : undefined}
            />
          )}

          {view === 'dashboard' && progress && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <Dashboard 
                progress={progress} 
                onSelectTopic={handleTopicSelect}
                onEditProfile={() => setView('setup')}
                onViewClassInfo={() => {
                  setIsAdminEditMode(false);
                  setIsAdminOpen(true);
                }}
                isEatingPudding={isEatingPudding}
              />
            </motion.div>
          )}

          {view === 'market' && progress && (
            <motion.div
              key="market"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <Market 
                balance={progress.currency}
                inventory={progress.inventory}
                onClose={() => setView('dashboard')}
                onBuy={handleMarketBuy}
                onApply={handleApplyItem}
              />
            </motion.div>
          )}

          {view === 'practice' && progress && (
            <motion.div
              key="practice"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <Practice 
                savedCards={progress.savedFlashcards || []}
                mascotId={progress.mascotId}
                onClose={() => setView('dashboard')}
              />
            </motion.div>
          )}

          {view === 'profile' && progress && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="h-full"
            >
              <Profile 
                progress={progress}
                onClose={() => setView('dashboard')}
              />
            </motion.div>
          )}

          {view === 'study-companion' && progress && (
            <motion.div
              key="study"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <StudyCompanion 
                onClose={() => setView('dashboard')}
                subject={progress.subject}
              />
            </motion.div>
          )}

          {view === 'lesson' && selectedTopic && (
            <ARLesson 
              topic={selectedTopic}
              mascotId={progress?.mascotId || 'lumi'}
              onExit={() => setView('dashboard')}
              onFinish={handleLessonComplete}
            />
          )}
        </AnimatePresence>

        {view === 'teaching' && selectedTopic && (
          <TeachingSession 
            topic={selectedTopic}
            mascotId={progress?.mascotId || 'lumi'}
            onExit={() => setView('dashboard')}
            onComplete={handleTeachingComplete}
          />
        )}

        {view === 'review' && sessionCards.length > 0 && (
          <FlashcardsReview 
            cards={sessionCards}
            mascotId={progress?.mascotId || 'lumi'}
            onComplete={handleReviewComplete}
            onExit={() => setView('dashboard')}
          />
        )}

        {loading && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center space-y-4">
            <div className="w-24 h-24 border-4 border-geo-border border-t-transparent rounded-full animate-spin" />
            <p className="text-xl font-bold text-geo-heading italic">LumiPal is making notes...</p>
          </div>
        )}



        <AnimatePresence>
          {isAdminOpen && (
            <AdminDashboard 
              onClose={() => setIsAdminOpen(false)} 
              isReadOnly={!isAdminEditMode}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation - only shown after setup and not on landing */}
      {(view !== 'setup' && view !== 'landing') && progress && (
        <nav className="h-24 bg-geo-sidebar border-t-2 border-geo-border flex items-center justify-center px-4 z-30 pb-safe">
          <div className="flex flex-1 justify-around max-w-2xl items-center">
            <NavItem 
              icon="/icon_home.png" 
              label="Home" 
              active={view === 'dashboard'} 
              onClick={() => setView('dashboard')}
              iconSize="w-20 h-20" 
            />
            <NavItem 
              icon="/icon_practice.png" 
              label="Practice" 
              active={view === 'practice'} 
              onClick={() => setView('practice')} 
              // Add these lines to change the size independently:
              iconSize="w-24 h-24"      // Adjust image size
            />
            <NavItem 
              icon="/icon_accompany.png" 
              label="Accompany" 
              active={view === 'study-companion'} 
              onClick={() => setView('study-companion')}
              iconSize="w-32 h-32 translate-x-2 -translate-y-1"
            />
            <NavItem 
              icon="/icon_market.png" 
              label="Market" 
              active={view === 'market'} 
              onClick={() => setView('market')}
              iconSize="w-16 h-16" 
            />
            <NavItem 
              icon="/icon_me.png" 
              label="My Profile" 
              active={view === 'profile'} 
              onClick={() => setView('profile')}
              iconSize="w-12 h-12" 
            />
          </div>
        </nav>
      )}
    </main>
  );
}

function NavItem({ 
  icon, 
  label, 
  active, 
  onClick, 
  disabled = false,
  iconSize = "w-11 h-11",
  containerSize = "w-14 h-14"
}: { 
  icon: string, 
  label: string, 
  active: boolean, 
  onClick: () => void, 
  disabled?: boolean,
  iconSize?: string,
  containerSize?: string
}) {
  const isImage = icon.startsWith('/') || icon.includes('.') || icon.length > 4; // Basic heuristic for image path vs emoji
  
  return (
    <div 
      className={`flex flex-col items-center gap-1 group cursor-pointer transition-opacity ${disabled ? 'opacity-30 cursor-not-allowed' : 'opacity-100'}`}
      onClick={!disabled ? onClick : undefined}
    >
      <div className={`${containerSize} rounded-full border-2 flex items-center justify-center transition-all ${
        active 
          ? 'bg-geo-yellow border-geo-yellow-border shadow-inner' 
          : 'bg-white border-geo-border group-hover:bg-geo-sidebar'
      }`}>
        {isImage ? (
          <img src={icon} alt="" className={`${iconSize} object-contain max-w-none`} />
        ) : (
          <span className="text-2xl">{icon}</span>
        )}
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-wider ${active ? 'text-geo-gold' : 'opacity-60'}`}>{label}</span>
    </div>
  );
}
