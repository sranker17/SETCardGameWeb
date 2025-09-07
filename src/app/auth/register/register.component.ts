import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="register-bg">
      <form class="register-card" (ngSubmit)="onSubmit()">
        <h2>Register</h2>
        <div class="register-field">
          <label for="username">Username</label>
          <input id="username" name="username" [(ngModel)]="username" required autocomplete="username" [disabled]="loading" />
        </div>
        <div class="register-field">
          <label for="password">Password</label>
          <input id="password" name="password" [(ngModel)]="password" type="password" required autocomplete="new-password" [disabled]="loading" />
        </div>
        <button type="submit" [disabled]="loading || !username || !password">{{ loading ? 'Registering...' : 'Register' }}</button>
        <div *ngIf="error" class="register-error">{{error}}</div>
        <button class="back-btn" type="button" (click)="goBack()" style="margin-top:2em;">&#8592; Back</button>
      </form>
    </div>
  `,
styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  goBack() {
    this.router.navigate(['/']);
  }
  username = '';
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  async onSubmit() {
    this.error = '';
    this.loading = true;
    try {
      const res = await this.auth.register({ username: this.username, password: this.password });
      localStorage.setItem('token', res.token);
      localStorage.setItem('username', this.username);
      await this.router.navigateByUrl('/');
    } catch (e: any) {
      this.error = e?.response?.data?.description || 'Registration failed';
    } finally {
      this.loading = false;
    }
  }
}


