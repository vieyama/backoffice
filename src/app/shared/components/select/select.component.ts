import { ChangeDetectionStrategy, Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideChevronDown, LucideSearch } from '@lucide/angular';

let nextSelectId = 0;

@Component({
  selector: 'app-select',
  imports: [LucideChevronDown, LucideSearch],
  templateUrl: './select.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly options = input.required<string[]>();
  readonly placeholder = input('Pilih opsi');
  readonly searchable = input(false);
  readonly error = input('');

  protected readonly selectId = `app-select-${++nextSelectId}`;
  protected readonly value = signal('');
  protected readonly isDisabled = signal(false);
  protected readonly isOpen = signal(false);
  protected readonly searchTerm = signal('');
  protected readonly filteredOptions = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    return query ? this.options().filter((option) => option.toLowerCase().includes(query)) : this.options();
  });

  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }

  protected toggle(): void {
    if (this.isDisabled()) return;
    this.isOpen.update((isOpen) => !isOpen);
    this.searchTerm.set('');
  }

  protected search(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected select(option: string): void {
    this.value.set(option);
    this.onChange(option);
    this.onTouched();
    this.isOpen.set(false);
    this.searchTerm.set('');
  }
}
