import { Component, computed, input } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { LabelText } from '../../atoms/label-text/label-text';
import { InputField } from '../../atoms/input-field/input-field';

@Component({
  selector: 'form-group',
  standalone: true,
  imports: [ReactiveFormsModule, LabelText, InputField],
  templateUrl: './form-group.html'
})
export class FormGroupComponent {
  label = input.required<string>();
  controlId = input.required<string>();
  control = input.required<FormControl>();
  type = input<string>('text');
  placeholder = input<string>('');
  icon = input<string>('');
  required = input<boolean>(false);

  hasError = computed(() => {
    const ctrl = this.control();
    return !!(ctrl?.invalid && ctrl?.touched);
  });

  errorMessage = computed((): string => {
    const errors = this.control()?.errors;
    if (!errors) return '';
    if (errors['required']) return 'Este campo es obligatorio.';
    if (errors['email']) return 'Ingresa un correo válido.';
    if (errors['minlength']) return `Mínimo ${errors['minlength'].requiredLength} caracteres.`;
    if (errors['maxlength']) return `Máximo ${errors['maxlength'].requiredLength} caracteres.`;
    return 'Campo inválido.';
  });
}