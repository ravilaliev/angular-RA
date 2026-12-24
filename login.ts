import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html'
})
export class Login {
  email = '';
  password = '';
  error = '';

  constructor(public auth: AuthService, private router: Router) {}

  submit() {
    if (this.auth.login(this.email, this.password)) {
      this.router.navigate(['/']);
    } else {
      this.error = 'Incorrect email or password.';
    }
  }
}
