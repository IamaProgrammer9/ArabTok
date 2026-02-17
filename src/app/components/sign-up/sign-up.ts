import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { SignUpService } from '../../services/sign-up-service';

@Component({
  selector: 'app-sign-up',
  imports: [
    ReactiveFormsModule,
    RouterLink,
],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.scss',
})
export class SignUp {
  constructor(
    private signupService: SignUpService,
    private router: Router,
  ) {}

  error: boolean = false;
  signup_message: string = 'Your info';

  signup_form = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
    password_repeat: new FormControl('', [Validators.required]),
  })

  signUp() {
    if (!this.signup_form.valid) {
      this.error = true;
      this.signup_message = 'Complete your sign up info!';
      return;
    };
    this.signupService.signUp(this.signup_form.get('username')?.value as string, this.signup_form.get('password')?.value as string).subscribe({
      next: (res) => {
        this.router.navigate(['/signin']);
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
