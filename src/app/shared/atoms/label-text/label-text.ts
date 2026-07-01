import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'label-text',
  imports: [],
  templateUrl: './label-text.html',
})
export class LabelText {
  text = input.required<string>();
  forId = input<string>('');
  required = input<boolean>(false);
  colorClass = input<string>('text-slate-300');

  labelClass = computed(() => this.colorClass());

}
