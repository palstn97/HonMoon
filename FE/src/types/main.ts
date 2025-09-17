// src/types/main.ts
export interface WeddingInfo {
  dDay: number;
  weddingDate: string; // ISO
  partnerName?: string;
}

export interface WeeklyAction {
  id: string;
  title: string;
  description: string;
  category: 'hall' | 'studio' | 'dress' | 'makeup' | 'budget' | 'other';
  priority: 'high' | 'medium' | 'low';
  dueDate?: string;
}

export interface ProgressSummary {
  overallProgress: number;
  budgetUsed: number;
  budgetTotal: number;
  confirmedBookings: {
    hall: boolean;
    studio: boolean;
    dress: boolean;
    makeup: boolean;
  };
}

export interface ChecklistItem {
  id: string;
  title: string;
  category: 'hall' | 'studio' | 'dress' | 'makeup' | 'other';
  isCompleted: boolean;
  dueDate?: string;
  isCustom: boolean;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  status: 'completed' | 'in-progress' | 'upcoming' | 'overdue';
  category: 'hall' | 'studio' | 'dress' | 'makeup' | 'ceremony';
}

export interface BudgetSummary {
  categories: {
    hall: { used: number; budget: number };
    studio: { used: number; budget: number };
    dress: { used: number; budget: number };
    makeup: { used: number; budget: number };
  };
  total: { used: number; budget: number };
}

export interface Vendor {
  id: string;
  name: string;
  category: 'hall' | 'studio' | 'dress' | 'makeup';
  image: string;
  rating: number;
  priceRange: string;
  location: string;
  isFavorite: boolean;
}

export interface CardState {
  status:
    | 'not-started'
    | 'has-shortlist'
    | 'booked'
    | 'scheduled'
    | 'completed';
  primaryCTA: string;
  category: 'hall' | 'studio' | 'dress' | 'makeup';
}
