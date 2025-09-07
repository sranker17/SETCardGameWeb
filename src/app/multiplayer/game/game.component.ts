import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CardSvgComponent } from '../../components/card-svg/card-svg.component';
import { CommonModule } from '@angular/common';
import { MultiplayerService } from '../../services/multiplayer.service';

@Component({
  selector: 'app-multiplayer-game',
  standalone: true,
  imports: [CommonModule, CardSvgComponent],
  template: `
    <h2>Multiplayer Game ({{gameId}})</h2>
    <div *ngIf="board.length" style="display:grid; grid-template-columns: repeat(3, 100px); gap:12px; justify-content:center; margin-top:12px;">
      <app-card-svg *ngFor="let c of board" [color]="c.color" [shape]="c.shape" [quantity]="c.quantity"></app-card-svg>
    </div>
  `,
  styles: ``
})
export class MultiplayerGameComponent {
  gameId = 0;
  board: any[] = [];
  private sub: any;
  private readonly svc = new MultiplayerService();
  constructor(private readonly ar: ActivatedRoute, private readonly router: Router) {
    this.ar.queryParams.subscribe(q => {
      this.gameId = +q['gameId'] || 0;
      this.init();
    });
  }
  async init() {
    await this.svc.connectWaiting();
    this.sub = this.svc.subscribeGame(this.gameId, msg => {
      // expect payload includes board array with color/shape/quantity strings
      if (msg.board) this.board = msg.board.map((x: string) => ({ color: x[0], shape: x[1], quantity: x[2] }));
      if (msg.winner) this.router.navigate(['/multiplayer/end'], { queryParams: { winner: msg.winner } });
    });
  }
}


