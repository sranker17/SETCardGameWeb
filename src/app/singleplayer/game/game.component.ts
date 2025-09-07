import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CardSvgComponent } from '../../components/card-svg/card-svg.component';
import { Card, CardColor, CardQuantity, CardShape } from '../../models/card';
import { hasSet, isSet } from '../../logic/singleplayer-game';
import { ScoreboardService } from '../../services/scoreboard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-singleplayer-game',
  standalone: true,
  imports: [CommonModule, CardSvgComponent],
  template: `
    <div>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>Points: {{points}}</div>
        <div>{{minutes}}:{{seconds}}</div>
      </div>
      <div class="card-grid">
        <button *ngFor="let card of board; let i = index"
          (click)="onCardClick(i)"
          class="card-btn">
          <app-card-svg [color]="card.color" [shape]="card.shape" [quantity]="card.quantity" [selectionBorder]="getCardBorder(i)"></app-card-svg>
        </button>
      </div>
      <button (click)="goBack()" class="back-btn">&#8592; Back</button>
    </div>
  `,
  styleUrls: ['./game.component.scss']
})
export class SingleplayerGameComponent {
  diff: 'EASY' | 'NORMAL' = 'NORMAL';
  deck: Card[] = [];
  board: Card[] = [];
  selected: Set<number> = new Set();
  points = 0;
  time = 0;
  timerId: any;
  selectionState: 'none' | 'correct' | 'incorrect' = 'none';
  lastSelected: number[] = [];

  goBack() {
    this.router.navigate(['/']);
  }

  get initialBoardSize(): number { return this.diff === 'EASY' ? 12 : 9; }

  get minutes() { const t = Math.floor(this.time); const m = Math.floor(t / 60); return m; }
  get seconds() { const t = Math.floor(this.time); const s = t % 60; return ('' + s).padStart(2, '0'); }

  constructor(private readonly ar: ActivatedRoute, private readonly router: Router, private readonly scoreboard: ScoreboardService) {
    this.ar.queryParams.subscribe(q => {
      this.diff = (q['diff'] === 'EASY' ? 'EASY' : 'NORMAL');
      this.startGame();
    });
  }

  startGame() {
    this.time = 0;
    this.selected.clear();
    this.deck = this.generateDeck();
    this.shuffle(this.deck);
    this.board = this.deck.splice(0, this.initialBoardSize);
    if (!hasSet(this.board)) this.replenishUntilHasSet();
    if (this.timerId) clearInterval(this.timerId);
    this.timerId = setInterval(() => this.time += 1, 1000);
  }

  generateDeck(): Card[] {
    const colors: CardColor[] = ['g','r','p'];
    const shapes: CardShape[] = ['d','o','s'];
    const quantities: CardQuantity[] = ['1','2','3'];
    const deck: Card[] = [];
    for (const c of colors) for (const s of shapes) for (const q of quantities) deck.push({ color: c, shape: s, quantity: q });
    return deck;
  }

  shuffle(arr: Card[]) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } }

  onCardClick(i: number) {
    if (this.selected.has(i)) this.selected.delete(i); else this.selected.add(i);
    this.selectionState = 'none';
    if (this.selected.size === 3) {
      const idx = Array.from(this.selected);
      const [a, b, c] = idx;
      this.lastSelected = idx;
      if (isSet(this.board[a], this.board[b], this.board[c])) {
        this.selectionState = 'correct';
        setTimeout(() => {
          this.points += 1;
          this.removeFromBoard(idx);
          this.selected.clear();
          this.selectionState = 'none';
          this.lastSelected = [];
          if (this.isGameOver()) this.endGame();
        }, 500);
      } else {
        this.selectionState = 'incorrect';
        setTimeout(() => {
          this.selected.clear();
          this.selectionState = 'none';
          this.lastSelected = [];
        }, 500);
      }
    }
  }

  getCardBorder(i: number): string | null {
    if (!this.selected.has(i)) return null;
    if (this.selectionState === 'correct' && this.lastSelected.includes(i)) return '#43a047'; // green
    if (this.selectionState === 'incorrect' && this.lastSelected.includes(i)) return '#e53935'; // red
    return 'orange';
  }

  removeFromBoard(indexes: number[]) {
    // Replace cards at the selected indexes with new cards from the deck (if available)
    const toReplace = [...indexes];
    for (const ix of toReplace) {
      if (this.deck.length > 0) {
        this.board[ix] = this.deck.shift()!;
      } else {
        // If no more cards in deck, remove the card
        this.board[ix] = null as any;
      }
    }
    // Remove any nulls (empty slots) from the board
    this.board = this.board.filter(card => card != null);
    if (!hasSet(this.board) && this.deck.length) this.replenishUntilHasSet();
  }

  replenishUntilHasSet() {
    while (!hasSet(this.board) && this.deck.length) {
      // add 3 more cards until set exists or deck empty
      for (let i = 0; i < 3 && this.deck.length; i++) this.board.push(this.deck.shift()!);
    }
  }

  isGameOver() {
    return this.deck.length === 0 && !hasSet(this.board);
  }

  async endGame() {
    clearInterval(this.timerId);
    let username: string | null = null;
    let token: string | null = null;
    try {
      // guard for SSR
      if (typeof localStorage !== 'undefined') {
        username = localStorage.getItem('username');
        token = localStorage.getItem('token');
      }
    } catch {}
    if (username && token) {
      try {
        // Ensure difficulty is 'NORMAL' or 'EASY' (uppercase), and score is integer
        const difficulty: 'Easy' | 'Normal' = this.diff === 'EASY' ? 'Easy' : 'Normal';
        const body = {
          username,
          difficulty,
          score: Math.floor(this.points),
          time: Math.floor(this.time)
        };
        await this.scoreboard.addScore(body);
      } catch {}
    }
    await this.router.navigate(['/singleplayer/end'], { queryParams: { score: Math.floor(this.points), time: Math.floor(this.time), diff: this.diff === 'EASY' ? 'EASY' : 'NORMAL' } });
  }
}


