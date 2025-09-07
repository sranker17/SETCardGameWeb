import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-difficulty',
  standalone: true,
  template: `
  <div class="difficulty-bg">
    <div class="difficulty-card">
      <div class="difficulty-container">
        <h2>Select Difficulty</h2>
        <button (click)="select('EASY')">Easy</button>
        <button (click)="select('NORMAL')">Normal</button>
        <button (click)="goBack()" class="back-btn">&#8592; Back</button>
      </div>
    </div>
  </div>
  `,
  styleUrls: ['./difficulty.component.scss']
})
export class DifficultyComponent {
  constructor(private router: Router) {}
  async select(diff: 'EASY' | 'NORMAL') {
    await this.router.navigate(['/singleplayer/game'], { queryParams: { diff } });
  }
  goBack() {
    this.router.navigate(['/']);
  }
}


