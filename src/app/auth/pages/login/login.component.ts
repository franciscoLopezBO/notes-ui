import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';
import { ToastService } from 'src/app/shared/services/toast.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastService) { 
  }

  onLogin(credentials: { email: string; password: string }) {
    this.authService.login(credentials as User).subscribe({
      next: (response) => {
        localStorage.setItem('user', JSON.stringify(response));
        this.toast.show('success', 'Login successful!');
        this.router.navigate(['/notes/all']);    
      },
      error: (err) => {
        console.error(err);
        this.toast.show('error', 'Login failed. Please try again.');
      }
    });
  }

  onSignUpRedirect() {
    this.router.navigate(['/auth/signup']);
  }

  onGoogleLogin() {
    throw new Error('Method not implemented.');
  }
}
