import axios from 'axios';
import { environment } from '../../environments/environment';
import { Injectable } from '@angular/core';

export interface ScoreEntry {
  username: string;
  difficulty: 'Easy' | 'Normal';
  score: number;
  time: number;
  userScore?: boolean;
}

export interface TopScores {
  easyScores: ScoreEntry[];
  normalScores: ScoreEntry[];
}

@Injectable({ providedIn: 'root' })
export class ScoreboardService {
  private base = (typeof window !== 'undefined' && window.location.hostname === 'localhost')
    ? '/scoreboard'
    : environment.apiBaseUrl.replace(/\/$/, '') + '/scoreboard';

  private authHeader() {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async getPlayerScores(endpoint: string): Promise<TopScores> {
    const { data } = await axios.get(`${this.base}${endpoint}` , { headers: this.authHeader() });
    return data;
  }

  async addScore(entry: ScoreEntry) {
    const { data } = await axios.post(`${this.base}`, entry, {
      headers: { 'Content-Type': 'application/json; charset=utf-8', ...this.authHeader() },
    });
    return data;
  }
}


