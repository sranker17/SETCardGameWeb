import axios from 'axios';
import { environment } from '../../environments/environment';
import { Injectable } from '@angular/core';

export interface AuthUser {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  expiresIn?: number;
  tokenGenerationDate?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Use dev proxy in local (relative path), fallback to absolute in production builds
  private base = (typeof window !== 'undefined' && window.location.hostname === 'localhost')
    ? '/auth'
    : environment.apiBaseUrl.replace(/\/$/, '') + '/auth';

  async login(user: AuthUser): Promise<AuthResponse> {
    const { data } = await axios.post(`${this.base}/login`, user, {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
    return data;
  }

  async register(user: AuthUser): Promise<AuthResponse> {
    const { data } = await axios.post(`${this.base}/signup`, user, {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
    return data;
  }
}

