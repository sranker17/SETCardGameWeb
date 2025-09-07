
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import axios from 'axios';

@Injectable({ providedIn: 'root' })
export class GlobalHttpErrorHandler {
  constructor(private router: Router) {
  // Patch axios globally
  axios.interceptors.response.use(
      (response: any) => response,
      (error: any) => {
        if (error?.response?.status === 403) {
          // Remove token and username
          if (typeof localStorage !== 'undefined') {
            localStorage.removeItem('token');
            localStorage.removeItem('username');
          }
          this.router.navigate(['/auth/login']);
        }
        return Promise.reject(error);
      }
    );
  }
}
