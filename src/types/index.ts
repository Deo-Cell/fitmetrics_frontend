export interface User {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
  token: string;
}

export interface Profile {
  email: string;
  weight?: number | string;
  heightCm?: number | string;
  age?: number | string;
  gender?: string;
  level?: string;
  goal?: string;
  activityLevel?: string;
}

export interface ProfileUpdate {
  weight?: number | null;
  heightCm?: number | null;
  age?: number | null;
  gender?: string | null;
  level?: string | null;
  goal?: string | null;
  activityLevel?: string | null;
}

export interface WorkoutSet {
  id: number;
  workoutId: number;
  exerciseId: number;
  setNumber: number;
  weight?: number | null;
  reps?: number | null;
  duration?: number | null;
  distance?: number | null;
  completed: boolean;
  exercise?: Exercise;
}

export interface Workout {
  id: number;
  name?: string;
  type?: string;
  status?: 'in_progress' | 'completed' | 'cancelled';
  duration?: number | null;
  notes?: string | null;
  completedAt?: string | null;
  createdAt: string;
  exercises?: WorkoutSet[];
}

export interface CreateWorkoutPayload {
  name: string;
  type: string;
  exercises: {
    exerciseId: number;
    type: string;
    sets: { reps: number; weight: number }[];
  }[];
}

export interface WorkoutFilters {
  type?: string;
  from?: string;
  to?: string;
}

export interface Exercise {
  id: number;
  name: string;
  muscleGroup?: string;
  equipment?: string;
  difficulty?: string;
  category?: string;
}

export interface ExerciseFilters {
  muscle?: string;
  equipment?: string;
  difficulty?: string;
  category?: string;
}

export interface DashboardStats {
  currentStreak: number;
  thisWeekWorkouts: number;
  totalWorkouts: number;
  topRecords: PersonalRecord[];
}

export interface PersonalRecord {
  exerciseId: number;
  exerciseName: string;
  muscleGroup: string;
  bestWeight: number;
  bestReps: number;
  estimated1RM: number;
  achievedAt: string;
  deltaKg: number | null;
}

export interface VolumeStats {
  totalVolume: number;
  totalSets: number;
  totalReps: number;
  workoutCount: number;
  deltaVolume: number | null;
  deltaSets: number | null;
  deltaReps: number | null;
  deltaWorkouts: number | null;
}

export interface VolumeHistoryPoint {
  date: string;
  volume: number;
}

export interface VolumeHistoryResponse {
  points: VolumeHistoryPoint[];
}

export interface VolumeDailyEntry {
  date: string;
  strength: number;
  cardio: number;
}

export interface VolumeDailyResponse {
  days: VolumeDailyEntry[];
  totalVolume: number;
  deltaPercent: number | null;
}

export interface VolumeFilters {
  from?: string;
  to?: string;
}

export interface BMIData {
  bmi: number;
  category: 'underweight' | 'normal' | 'overweight' | 'obese';
  weight: number;
  heightCm: number;
}

export interface TDEEBreakdownItem {
  label: string;
  sublabel: string;
  value: number;
  pct: number;
  color: string;
}

export interface TDEEData {
  tdee: number;
  bmr: number;
  activityLevel: string;
  breakdown: TDEEBreakdownItem[];
  target: { min: number; max: number; goalLabel: string };
  profile: { weight: number; heightCm: number; age: number; gender: string };
}

export interface CaloriesData {
  caloriesBurned: number;
  met: number;
  durationMinutes: number;
  workoutType: string;
}
