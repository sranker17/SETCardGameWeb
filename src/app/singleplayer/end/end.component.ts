import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-singleplayer-end',
  standalone: true,
  template: `
    <div class="game-over-bg">
      <div class="game-over-card">
        <div class="game-over-container">
          <h2>Game Over</h2>
          <div class="game-over-data">
            <p>Difficulty: {{diff}}</p>
            <p>Score: {{score}}</p>
            <p>Time: {{time}}s</p>
          </div>
          <div class="game-over-actions">
            <button (click)="back()">&#8592; Back</button>
            <button (click)="playAgain()">Play Again</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./end.component.scss']
})
export class SingleplayerEndComponent {
  diff = '';
  score = 0;
  time = 0;
  constructor(private ar: ActivatedRoute, private router: Router) {
    this.ar.queryParams.subscribe(q => {
      this.diff = q['diff'] || '';
      this.score = +q['score'] || 0;
      this.time = +q['time'] || 0;
    });
  }
  async back() { await this.router.navigateByUrl('/'); }
  playAgain() {
    this.router.navigate(['/singleplayer/game'], { queryParams: { diff: this.diff } });
  }
}


