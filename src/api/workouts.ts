import { api } from './client';
import type { Workout, WorkoutFilters, CreateWorkoutPayload } from '../types';

export function getWorkouts(filters: WorkoutFilters = {}) {
  const params = new URLSearchParams();
  if (filters.type) params.set('type', filters.type);
  if (filters.from) params.set('from', filters.from);
  if (filters.to) params.set('to', filters.to);
  const qs = params.toString();
  return api.get<Workout[]>(`/workouts${qs ? `?${qs}` : ''}`);
}

export function getWorkout(id: number) {
  return api.get<Workout>(`/workouts/${id}`);
}

export function createWorkout(data: CreateWorkoutPayload) {
  return api.post<Workout>('/workouts', data);
}

export function updateWorkout(id: number, data: Partial<Workout>) {
  return api.put<Workout>(`/workouts/${id}`, data);
}

export function deleteWorkout(id: number) {
  return api.delete<void>(`/workouts/${id}`);
}

export function completeWorkout(id: number) {
  return api.post<Workout>(`/workouts/${id}/complete`);
}
