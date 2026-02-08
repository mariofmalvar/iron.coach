
export interface Exercise {
  name: string;
  series: number;
  reps: string;
}

export interface WorkoutDay {
  day: string;
  muscleGroup: string;
  exercises: Exercise[];
}

export interface UserStats {
  streak: number;
  maxStreak: number;
  lastTrained: string | null; // ISO Date
  totalDays: number;
  missedDays: number;
}

export interface UserPreferences {
  level: 'principiante' | 'intermedio' | 'avanzado';
  daysPerWeek: number;
  goal: 'fuerza' | 'hipertrofia' | 'definición' | 'forma';
  equipment: 'maquinas' | 'peso libre' | 'ambos';
  timePerSession: number;
}

export interface PrestigeTier {
  minDays: number;
  name: string;
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
