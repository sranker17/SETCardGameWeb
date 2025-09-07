import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-select-type',
  standalone: true,
  template: `
    <div class="mp-bg">
      <div class="mp-card">
        <h2>Multiplayer</h2>
        <button (click)="random()">Random Match</button>
        <button (click)="create()">Create Private</button>
        <button (click)="join()">Join Private</button>
        <button class="back-btn" (click)="goBack()" style="margin-top:2em;">&#8592; Back</button>
      </div>
    </div>
  `,
  styleUrls: ['./select-type.component.scss']
})
export class SelectTypeComponent {
  constructor(private readonly router: Router) {}
  async random() { await this.router.navigateByUrl('/multiplayer/waiting'); }
  async create() { await this.router.navigateByUrl('/multiplayer/create'); }
  async join() { await this.router.navigateByUrl('/multiplayer/join'); }
  goBack() { this.router.navigate(['/']); }
}


