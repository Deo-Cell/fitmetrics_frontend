import { api } from './client';
import type { DashboardStats, PersonalRecord, VolumeStats, VolumeFilters, VolumeDailyResponse, VolumeHistoryResponse } from '../types';

export function getDashboard() {
  return api.get<DashboardStats>('/stats/dashboard');
}

export function getPersonalRecords() {
  return api.get<PersonalRecord[]>('/stats/personal-records');
}

export function getVolume(filters: VolumeFilters = {}) {
  const params = new URLSearchParams();
  if (filters.from) params.set('from', filters.from);
  if (filters.to) params.set('to', filters.to);
  const qs = params.toString();
  return api.get<VolumeStats>(`/stats/volume${qs ? `?${qs}` : ''}`);
}

export function getVolumeDaily(period: 'week' | 'month' | '90d' = 'week') {
  return api.get<VolumeDailyResponse>(`/stats/volume-daily?period=${period}`);
}

export function getVolumeHistory(months = 3) {
  return api.get<VolumeHistoryResponse>(`/stats/volume-history?months=${months}`);
}
