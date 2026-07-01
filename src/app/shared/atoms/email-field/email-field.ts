import { Component, input, signal } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'email-field',
  imports: [],
  templateUrl: './email-field.html',
})
export class EmailField implements ControlValueAccessor {
  inputId = input<string>('');
  type = input<string>('email');
  placeholder = input<string>('');
  icon = input<string>('');
  hasError = input<boolean>(false);
  errorMessage = input<string>('');

  value = signal<string>('');
  isDisabled = signal<boolean>(false);

  onChange = (_: string) => { };
  onTouched = () => { };

  onInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.value.set(val);
    this.onChange(val);
  }

  writeValue(val: string): void { this.value.set(val ?? ''); }
  registerOnChange(fn: typeof this.onChange): void { this.onChange = fn; }
  registerOnTouched(fn: typeof this.onTouched): void { this.onTouched = fn; }
  setDisabledState(disabled: boolean): void { this.isDisabled.set(disabled); }
}
