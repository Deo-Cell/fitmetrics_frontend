import { api } from './client';
import type { Profile, ProfileUpdate } from '../types';

export function getProfile() {
  return api.get<Profile>('/profile');
}

export function updateProfile(data: ProfileUpdate) {
  return api.put<Profile>('/profile', data);
}
