import { api } from './client';
import type { Exercise, ExerciseFilters } from '../types';

export function getExercises(filters: ExerciseFilters = {}) {
  const params = new URLSearchParams();
  if (filters.muscle) params.set('muscle', filters.muscle);
  if (filters.equipment) params.set('equipment', filters.equipment);
  if (filters.difficulty) params.set('difficulty', filters.difficulty);
  if (filters.category) params.set('category', filters.category);
  const qs = params.toString();
  return api.get<Exercise[]>(`/exercises${qs ? `?${qs}` : ''}`);
}

export function getExercise(id: number) {
  return api.get<Exercise>(`/exercises/${id}`);
}

export interface CreateExercisePayload {
  name: string;
  category: string;
  muscleGroup: string;
  equipment?: string;
  difficulty?: string;
  description?: string;
}

export function createExercise(data: CreateExercisePayload) {
  return api.post<Exercise>('/exercises', data);
}
