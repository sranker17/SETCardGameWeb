import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MultiplayerService } from '../../services/multiplayer.service';

@Component({
  selector: 'app-join',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Join Private Game</h2>
    <form (ngSubmit)="join()">
      <label>Code <input [(ngModel)]="code" name="code" required></label>
      <button type="submit">Join</button>
    </form>
  `,
  styles: ``
})
export class JoinComponent {
  code = '';
  private readonly svc = new MultiplayerService();
  constructor(private readonly router: Router) {}
  async join() {
    await this.svc.connectWaiting();
    // server likely has a specific endpoint; we reuse create/connect for demo
    localStorage.setItem('joinCode', this.code);
    await this.router.navigate(['/multiplayer/game'], { queryParams: { gameId: this.code } });
  }
}


