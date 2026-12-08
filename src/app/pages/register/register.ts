// @ts-ignore

import { Component } from '@angular/core';
import { FormBuilder, FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'register',
  standalone: true,
  imports: [
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
  ],
  template: `./register.html`,
  styleUrls: ['./register.css'],
})

export class RegisterComponent {
  fullName: string = '';
  email: string = '';
  password: string = '';

  errorMessage: string = '';
  successMessage: string = '';

  isLoading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;

    this.authService.register(this.fullName, this.email, this.password).subscribe(
      {
        next: () => {
          this.successMessage = 'Cuenta creada, ahora inicia sesion';
          this.isLoading = false;
          setTimeout(() => this.router.navigate(['/login']), 1500);
        },

        error: err => {
          this.errorMessage = err.message?.message || 'Error al registrar. Intenta de nuevo';
          this.isLoading = false;
        }
      });
  }
}
