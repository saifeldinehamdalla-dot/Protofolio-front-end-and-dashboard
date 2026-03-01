import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Register {
  formData = { name: '', email: '', password: '', confirmPassword: '' };
  isLoading = false;
  error: string | null = null;
  success: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  register(): void {
    if (!this.formData.name || !this.formData.email || !this.formData.password) {
      this.error = 'Please fill in all fields';
      return;
    }

    if (this.formData.password !== this.formData.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    if (this.formData.password.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return;
    }

    this.isLoading = true;
    this.error = null;
    this.success = null;

    this.authService.register({
      name: this.formData.name,
      email: this.formData.email,
      password: this.formData.password
    }).subscribe({
      next: () => {
        this.isLoading = false;
        this.success = 'Registration successful! Redirecting...';
        setTimeout(() => this.router.navigate(['/dashboard']), 2000);
      },
      error: (err) => {
        console.error('Register error:', err);
        this.error = err.error?.message || 'Registration failed. Email might be already in use.';
        this.isLoading = false;
      }
    });
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }
}
