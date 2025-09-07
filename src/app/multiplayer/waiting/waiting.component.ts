import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MultiplayerService } from '../../services/multiplayer.service';

@Component({
  selector: 'app-waiting',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Waiting for Opponent...</h2>
    <p *ngIf="gameId">Game ID: {{gameId}}</p>
  `,
  styles: ``
})
export class WaitingComponent {
  gameId: number | null = null;
  private sub: any;
  private readonly svc = new MultiplayerService();
  constructor(private readonly router: Router) { this.init(); }
  async init() {
    const username = localStorage.getItem('username') || '';
    await this.svc.connectWaiting();
    this.sub = this.svc.subscribeWaiting(msg => {
      if (msg.player1 === username || msg.player2 === username) {
        this.gameId = +msg.gameId;
        if (msg.player1 !== 'null' && msg.player2 !== 'null') this.router.navigate(['/multiplayer/game'], { queryParams: { gameId: this.gameId } });
      }
    });
    this.svc.sendConnectRandom(username);
  }
}


