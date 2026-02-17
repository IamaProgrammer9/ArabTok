import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SignInService } from '../../services/sign-in-service';

@Component({
  selector: 'app-sign-in',
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.scss',
})
export class SignIn {
  constructor(
    private signinService: SignInService,
    private router: Router,
  ) {}

  signin_form = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  })

  error: boolean = false;
  signin_message: string = 'Your info';

  signin() {
    if (!this.signin_form.valid) {
      this.error = true;
      this.signin_message = 'Complete your sign in info!';
      return;
    }

    this.signinService.signIn(
      this.signin_form.get('username')?.value as string,
      this.signin_form.get('password')?.value as string,
    ).subscribe({
      next: (res) => {
        let token = res.token;
        localStorage.setItem('token', token);
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.error = true;
        this.signin_message = 'Invalid info';
      }
    })
  }
}
