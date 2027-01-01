export type PageId =
  | 'dashboard'
  | 'matrix'
  | 'planner'
  | 'calendar'
  | 'assistant'
  | 'habits'
  | 'reports'
  | 'focus'
  | 'music'
  | 'support'
  | 'admin'
  | 'calculator'
  | 'settings';

export type Quadrant = 'q1' | 'q2' | 'q3' | 'q4';

export type TimeBlock = 'morning' | 'afternoon' | 'evening';

export type ThemeMode = 'light' | 'dark';

export interface Task {
  id: string;
  title: string;
  description?: string;
  quadrant: Quadrant;
  priority: string;
  deadline: string;
  day: number;
  month?: string;
  year?: string;
  time: string;
  timeBlock: TimeBlock;
  category: string;
  completed: boolean;
  createdAt: number;
  completedAt?: number;
}

export interface Habit {
  id: string;
  title: string;
  streak: number;
  doneToday: boolean;
  days: boolean[];
}

export interface Profile {
  name: string;
  role: string;
  interests?: string;
  dislikes?: string;
  assistantName?: string;
  onboarded?: boolean;
}

export interface NotificationPrefs {
  urgent: boolean;
  aria: boolean;
  habits: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'aria';
  text: string;
  createdAt: number;
}

export interface TaskModalOptions {
  mode: 'create' | 'edit';
  task?: Task;
  quadrant?: Quadrant;
  day?: number;
  month?: string;
  year?: string;
  timeBlock?: TimeBlock;
  time?: string;
}
