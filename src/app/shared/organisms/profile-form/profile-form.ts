import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { SubmitButton } from '../../atoms/submit-button/submit-button';
import { FormGroupComponent } from "../../molecules/form-group/form-group";
import { Router } from '@angular/router'
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-profile-form',
  imports: [ReactiveFormsModule, SubmitButton, FormGroupComponent],
  templateUrl: './profile-form.html',
})
export class ProfileForm {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router)

  // Estado del componente con signals
  loading = signal(false);
  saved = signal(false);

  // Formulario reactivo
  profileForm = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    apellido: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    passwordActual: [''],
    passwordNueva: ['', [Validators.minLength(8)]]
  });

  // Derivados con computed — actualizaciones automáticas sin suscripciones
  fullName = computed(() => {
    const n = this.profileForm.get('nombre')?.value ?? '';
    const a = this.profileForm.get('apellido')?.value ?? '';
    return `${n} ${a}`.trim();
  });

  initials = computed(() => {
    const n = this.profileForm.get('nombre')?.value?.[0] ?? '';
    const a = this.profileForm.get('apellido')?.value?.[0] ?? '';
    return (n + a).toUpperCase() || 'GT';
  });

  emailValue = computed(() => this.profileForm.get('email')?.value ?? '');

  getControl(name: string): FormControl {
    return this.profileForm.get(name) as FormControl;
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.saved.set(false);

    // Simula llamada HTTP — reemplaza con httpResource o servicio real
    setTimeout(() => {
      this.loading.set(false);
      this.saved.set(true);
      console.log('Perfil guardado:', this.profileForm.value);
    }, 1500);
  }

  onCancel(): void {
    this.profileForm.reset();
    this.saved.set(false);
    this.router.navigate(['/login'])
  }

}
