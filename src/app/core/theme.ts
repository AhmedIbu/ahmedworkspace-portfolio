import { Injectable, effect, signal } from '@angular/core';

/** Light/dark theme state, reflected on <html data-theme> and persisted. */
@Injectable({ providedIn: 'root' })
export class Theme {
  readonly mode = signal<'dark' | 'light'>(
    (localStorage.getItem('theme') as 'dark' | 'light') ?? 'dark'
  );

  constructor() {
    effect(() => {
      document.documentElement.setAttribute('data-theme', this.mode());
      localStorage.setItem('theme', this.mode());
    });
  }

  toggle(): void {
    this.mode.update(m => (m === 'dark' ? 'light' : 'dark'));
  }
}
