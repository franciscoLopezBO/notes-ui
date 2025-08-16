import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';
import { ToastService } from 'src/app/shared/services/toast.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastService) {
  }

  onLoginRedirect() {
    this.router.navigate(['/auth/login']);
  }

  onGoogleLogin() {
    throw new Error('Method not implemented.');
  }

  onSignup(credentials: { email: string; password: string; }) {
    this.authService.signup(credentials as User).subscribe({
      next: (response) => {
        localStorage.setItem('user', JSON.stringify(response));
        this.toast.show('success', 'Account created successfully!');
        this.router.navigate(['/notes/all']);
      },
      error: (err) => {
        console.error(err);
        this.toast.show('error', 'Signup failed. Please try again.');
      }
    });
  }

}
