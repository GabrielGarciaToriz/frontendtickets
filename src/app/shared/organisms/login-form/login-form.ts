import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { SubmitButton } from '../../atoms/submit-button/submit-button';
import { FormGroupComponent } from '../../molecules/form-group/form-group';
import { PasswordGroup } from "../../molecules/password-group/password-group";
import { Router } from '@angular/router'
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'login-form',
  imports: [ReactiveFormsModule, SubmitButton, FormGroupComponent, PasswordGroup],
  templateUrl: './login-form.html',
})
export class LoginForm {
  private readonly fb = inject(FormBuilder)
  private readonly router = inject(Router)
  private readonly authService = inject(AuthService)
  loading = signal(false);
  error = signal<string>('');
  loginForm = this.fb.group({
    correo: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  })

  getControl(name: string): FormControl {
    return this.loginForm.get(name) as FormControl
  }
  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;

    }
    this.loading.set(true)
    this.error.set('')

    const { correo, password } = this.loginForm.value;

    this.authService.login(correo!, password!).subscribe(
      {
        next: () => {
          this.loading.set(false)
          this.redirigirSegunRol();
        }
      }
    )
  }
  private redirigirSegunRol(): void {
    const rol = this.authService.obtenerRol();
    switch (rol) {
      case 'ADMIN':
        this.router.navigate(['/usuarios']);
        break;
      case 'AGENTE_SOPORTE':
        this.router.navigate(['/tickets/asignados']);
        break;
      default:
        this.router.navigate(['/tickets']);
    }
  }



  onCancel() {
    this.router.navigate(['/register'])
  }

}
