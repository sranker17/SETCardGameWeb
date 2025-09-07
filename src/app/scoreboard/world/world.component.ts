import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScoreboardService, TopScores } from '../../services/scoreboard.service';

@Component({
  selector: 'app-world',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="scoreboard-page">
      <div class="scoreboard-card">
        <h2>World Scores</h2>
        <div *ngIf="scores" class="scoreboard-lists">
          <div class="scoreboard-scroll-list">
            <h3>Easy</h3>
            <ul>
              <li *ngFor="let s of scores.easyScores">{{s.username}} - {{s.score}} ({{s.time}}s)</li>
            </ul>
          </div>
          <div class="scoreboard-scroll-list">
            <h3>Normal</h3>
            <ul>
              <li *ngFor="let s of scores.normalScores">{{s.username}} - {{s.score}} ({{s.time}}s)</li>
            </ul>
          </div>
        </div>
        <button class="back-btn" (click)="goBack()">&#8592; Back</button>
      </div>
    </div>
  `,
  styleUrls: ['./world.component.scss']
})
export class WorldComponent {
  scores: TopScores | null = null;
  constructor(private sb: ScoreboardService) {
    this.load();
  }
  async load() {
    this.scores = await this.sb.getPlayerScores('/top');
  }
  goBack() {
    window.location.href = '/';
  }
}


