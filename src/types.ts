/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Topic {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  guidingQuestions?: string[];
}

export interface Flashcard {
  question: string;
  answer: string;
  topicTitle?: string;
  subject?: string;
  timestamp?: number;
}

export interface MarketItem {
  id: string;
  name: string;
  description: string;
  price: number;
  type: 'spell' | 'item' | 'accessory';
  effect?: string;
  image: string;
}

export type ViewState = 'landing' | 'setup' | 'dashboard' | 'teaching' | 'review' | 'market' | 'practice' | 'study-companion' | 'profile' | 'lesson';

export interface UserProgress {
  name: string;
  mascotId: string;
  schoolYear: string;
  subject: string;
  currency: number;
  inventory: string[];
  savedFlashcards: Flashcard[];
}

export interface ElfinState {
  name: string;
  energy: number;
  knowledge: number;
  mood: 'happy' | 'curious' | 'confused' | 'sleepy';
}
