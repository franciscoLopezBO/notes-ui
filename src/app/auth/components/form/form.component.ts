import { booleanAttribute, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {
  @Input({transform: booleanAttribute}) isSignup: boolean = false;
  @Input() title: string = 'Welcome to Note';
  @Input() subtitle: string = 'Please log in to continue';
  @Input() submitLabel: string = 'Login';
  @Input() footerText: string = 'No account yet?';
  @Input() footerActionLabel: string = 'Sign Up';

  @Output() formSubmit = new EventEmitter<{ email: string; password: string }>();
  @Output() googleLogin = new EventEmitter<void>();
  @Output() footerAction = new EventEmitter<void>();

  authForm: FormGroup;
  logoUrl: string = 'assets/LogoWrapper.png';
  infoUrl: string = 'assets/InfoCircle.png';
  logoGoogleUrl: string = 'assets/Google.png';

  constructor(private fb: FormBuilder) {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  onSubmit() {
    if (this.authForm.valid) {
      this.formSubmit.emit(this.authForm.value);
    }
  }
}
