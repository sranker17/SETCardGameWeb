import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-multiplayer-end',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Game Over</h2>
    <p *ngIf="winner">Winner: {{winner}}</p>
    <button (click)="back()">Back</button>
  `,
  styles: ``
})
export class MultiplayerEndComponent {
  winner = '';
  constructor(private ar: ActivatedRoute, private router: Router) {
    this.ar.queryParams.subscribe(q => this.winner = q['winner'] || '');
  }
  async back() { await this.router.navigateByUrl('/'); }
}


