import { Component } from '@angular/core';
import { CardSvgComponent } from '../components/card-svg/card-svg.component';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CardSvgComponent, RouterLink],
  template: `
    <div class="main-menu-bg">
      <div class="main-menu-card">
        <div class="main-menu-title">
          <img src="assets/mipmap-xxhdpi/ic_launcher.png" alt="SET Logo" class="main-menu-logo" />
          <h1>SET Card Game</h1>
        </div>
        <div class="main-menu-icons">
          <app-card-svg color="g" shape="d" quantity="1"></app-card-svg>
          <app-card-svg color="r" shape="o" quantity="2"></app-card-svg>
          <app-card-svg color="p" shape="s" quantity="3"></app-card-svg>
        </div>
        <nav class="main-menu-nav">
          <a *ngIf="!isLoggedIn" routerLink="/auth/login"><span class="material-icons">login</span> Login</a>
          <a *ngIf="!isLoggedIn" routerLink="/auth/register"><span class="material-icons">person_add</span> Register</a>
          <a [routerLink]="isLoggedIn ? '/singleplayer/difficulty' : null" [class.disabled-link]="!isLoggedIn" tabindex="{{isLoggedIn ? 0 : -1}}"><span class="material-icons">person</span> Singleplayer</a>
          <a [routerLink]="isLoggedIn ? '/multiplayer/select' : null" [class.disabled-link]="!isLoggedIn" tabindex="{{isLoggedIn ? 0 : -1}}"><span class="material-icons">groups</span> Multiplayer</a>
          <a [routerLink]="isLoggedIn ? '/scoreboard/world' : null" [class.disabled-link]="!isLoggedIn" tabindex="{{isLoggedIn ? 0 : -1}}"><span class="material-icons">public</span> World Scores</a>
          <a [routerLink]="isLoggedIn ? '/scoreboard/player' : null" [class.disabled-link]="!isLoggedIn" tabindex="{{isLoggedIn ? 0 : -1}}"><span class="material-icons">star</span> Player Scores</a>
          <button *ngIf="isLoggedIn" class="logout-btn" (click)="logout()"><span class="material-icons">logout</span> Logout</button>
        </nav>
        <div *ngIf="!isLoggedIn" class="login-hint">Login required to access game and scores.</div>
      </div>
    </div>
  `,
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  get isLoggedIn(): boolean {
    try {
      return typeof localStorage !== 'undefined' && !!localStorage.getItem('token');
    } catch {
      return false;
    }
  }

  logout() {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
    }
  }
}


