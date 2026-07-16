import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'sm' | 'md' | 'icon';
export type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  readonly type = input<ButtonType>('button');
  readonly disabled = input(false);
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly fullWidth = input(false);

  protected buttonClass(): string {
    const base = 'inline-flex cursor-pointer items-center justify-center gap-2 font-bold transition disabled:cursor-not-allowed disabled:opacity-70';
    const variants: Record<ButtonVariant, string> = {
      primary: 'bg-[#2454c6] text-white hover:bg-blue-800',
      secondary: 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
    };
    const sizes: Record<ButtonSize, string> = {
      sm: 'rounded-lg px-3 py-2 text-xs',
      md: 'rounded-xl px-4 py-2.5 text-sm',
      icon: 'rounded-lg px-2 py-2 text-sm'
    };

    return `${base} ${variants[this.variant()]} ${sizes[this.size()]}${this.fullWidth() ? ' w-full' : ''}`;
  }
}
