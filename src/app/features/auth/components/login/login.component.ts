import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FormBuilderService } from 'src/app/core/services/form-builder.service';
import { ToastService } from '../../../../shared/services/toast.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  private readonly router = inject(Router);
  loginForm!: FormGroup;

  constructor(
    private readonly authService: AuthService,
    private readonly toast: ToastService,
    private readonly formBuilderService: FormBuilderService
  ) {}

  ngOnInit(): void {
    const model = { email: '', password: '' };
    const rules = {
      email: [Validators.required, Validators.email],
      password: [Validators.required, Validators.minLength(6)],
    };
    this.loginForm = this.formBuilderService.createFormFromModel(model, rules);
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.toast.error('Formulario inválido.');
      this.loginForm.markAllAsTouched();
      return;
    }
    const request = this.loginForm.value;

    this.authService.login(request).subscribe({
      next: (res) => {
        this.toast.success(res.message);
        this.authService.setToken(res.data);
        this.loginForm.reset();
        this.router.navigate(['/products']);
      },
      error: (err) => this.toast.error(err.error.message),
    });
  }

  recover(): void {
    const email = this.loginForm.get('email')?.value;
    if (email == '') {
      this.toast.error('Ingresa tu email.');
      return;
    }

    this.authService.recover(email).subscribe({
      next: (res) => {
        this.toast.success(res.message);
        this.loginForm.reset();
      },
      error: (err) => this.toast.error(err.error.message),
    });
  }
}
