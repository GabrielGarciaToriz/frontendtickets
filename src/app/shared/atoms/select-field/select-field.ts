import { CommonModule } from '@angular/common';
import { Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface SelectOption {
  value: string | number;
  label: string;
}
@Component({
  selector: 'select-field',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectField),
      multi: true,
    },
  ],
  imports: [CommonModule],
  templateUrl: './select-field.html',
})
export class SelectField implements ControlValueAccessor {
  inputId = input<string>('');
  placeholder = input<string>('Selecciona una opción');
  icon = input<string>('');
  options = input<SelectOption[]>([]);
  hasError = input<boolean>(false);
  errorMessage = input<string>('');
  value = signal<string | number>('');
  isDisabled = signal<boolean>(false);

  onChange = (_: string | number) => { };
  onTouched = () => { };

  onSelect(event: Event): void {
    const val = (event.target as HTMLSelectElement).value
    this.value.set(val)
    this.onChange(val)
  }

  writeValue(val: string | number): void {
    this.value.set(val ?? '')
  }
  
  registerOnChange(fn: typeof this.onChange): void { this.onChange = fn; }
  registerOnTouched(fn: typeof this.onTouched): void { this.onTouched = fn; }
  setDisabledState(disabled: boolean): void { this.isDisabled.set(disabled); }

}
