import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MultiplayerService } from '../../services/multiplayer.service';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Create Private Game</h2>
    <p *ngIf="gameId">Share this code: {{gameId}}</p>
  `,
  styles: ``
})
export class CreateComponent {
  gameId: number | null = null;
  private sub: any;
  private readonly svc = new MultiplayerService();
  constructor(private readonly router: Router) { this.init(); }
  async init() {
    const username = localStorage.getItem('username') || '';
    await this.svc.connectWaiting();
    this.sub = this.svc.subscribeWaiting(msg => {
      if (msg.player1 === username) {
        this.gameId = +msg.gameId;
        if (msg.player2 !== 'null') this.router.navigate(['/multiplayer/game'], { queryParams: { gameId: this.gameId } });
      }
    });
    this.svc.sendCreate(username);
  }
}


