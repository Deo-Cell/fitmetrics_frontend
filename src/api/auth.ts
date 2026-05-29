import { api } from './client';
import type { AuthResponse } from '../types';

export function login(email: string, password: string) {
  return api.post<AuthResponse>('/auth/login', { email, password });
}

export function register(email: string, password: string, firstName: string, lastName: string) {
  return api.post<AuthResponse>('/auth/register', { email, password, firstName, lastName });
}
