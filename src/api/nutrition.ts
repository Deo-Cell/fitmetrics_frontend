import { api } from './client';
import type { BMIData, TDEEData, CaloriesData } from '../types';

export function getBMI() {
  return api.get<BMIData>('/nutrition/bmi');
}

export function getTDEE() {
  return api.get<TDEEData>('/nutrition/tdee');
}

export function getCaloriesBurned(duration: string, workoutType: string) {
  return api.get<CaloriesData>(`/nutrition/calories-burned?duration=${duration}&type=${workoutType}`);
}
