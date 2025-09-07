import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
  { path: 'auth/login', loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'auth/register', loadComponent: () => import('./auth/register/register.component').then(m => m.RegisterComponent) },
  { path: 'singleplayer/difficulty', loadComponent: () => import('./singleplayer/difficulty/difficulty.component').then(m => m.DifficultyComponent) },
  { path: 'singleplayer/game', loadComponent: () => import('./singleplayer/game/game.component').then(m => m.SingleplayerGameComponent) },
  { path: 'singleplayer/end', loadComponent: () => import('./singleplayer/end/end.component').then(m => m.SingleplayerEndComponent) },
  { path: 'multiplayer/select', loadComponent: () => import('./multiplayer/select-type/select-type.component').then(m => m.SelectTypeComponent) },
  { path: 'multiplayer/waiting', loadComponent: () => import('./multiplayer/waiting/waiting.component').then(m => m.WaitingComponent) },
  { path: 'multiplayer/join', loadComponent: () => import('./multiplayer/join/join.component').then(m => m.JoinComponent) },
  { path: 'multiplayer/create', loadComponent: () => import('./multiplayer/create/create.component').then(m => m.CreateComponent) },
  { path: 'multiplayer/game', loadComponent: () => import('./multiplayer/game/game.component').then(m => m.MultiplayerGameComponent) },
  { path: 'multiplayer/end', loadComponent: () => import('./multiplayer/end/end.component').then(m => m.MultiplayerEndComponent) },
  { path: 'scoreboard/world', loadComponent: () => import('./scoreboard/world/world.component').then(m => m.WorldComponent) },
  { path: 'scoreboard/player', loadComponent: () => import('./scoreboard/player/player.component').then(m => m.PlayerComponent) },
  { path: '**', redirectTo: '' },
];
