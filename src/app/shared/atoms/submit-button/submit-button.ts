import { Component, computed, input, output } from '@angular/core';

type Variant = 'primary' | 'secondary' | 'accent';
type ButtonType = 'button' | 'submit';


@Component({
  selector: 'submit-button',
  imports: [],
  templateUrl: './submit-button.html',
})
export class SubmitButton {
  label = input<string>('Guardar');
  type = input<ButtonType>('submit');
  variant = input<Variant>('primary');
  disabled = input<boolean>(false);
  loading = input<boolean>(false);

  clicked = output<void>();

  variantClass = computed(() => {
    const map: Record<Variant, string> = {
      primary: 'bg-[#2E9E6B] hover:bg-[#26875a] text-white focus:ring-[#2E9E6B]',
      secondary: 'bg-transparent border border-slate-600 hover:border-slate-400 text-slate-300 focus:ring-slate-500',
      accent: 'bg-[#E08020] hover:bg-[#c46e18] text-white focus:ring-[#E08020]'
    };
    return map[this.variant()];
  });

}
