import { ChangeDetectionStrategy, Component, afterNextRender, inject, signal } from '@angular/core';
import { Motion } from '../../core/motion';

@Component({
  selector: 'app-preloader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="preloader" [class.done]="done()">
      <div class="preloader__text">
        @for (letter of letters; track $index) {<span class="preloader__letter">{{ letter }}</span>}
      </div>
      <div class="preloader__bar"><span></span></div>
    </div>
  `,
  styleUrl: './preloader.css'
})
export class Preloader {
  protected readonly letters = 'AHMED'.split('');
  protected readonly done = signal(false);

  constructor() {
    const motion = inject(Motion);
    afterNextRender(() => {
      const hide = () => this.done.set(true);
      if (document.readyState === 'complete') {
        setTimeout(hide, motion.prefersReduced ? 0 : 900);
      } else {
        window.addEventListener('load', () => setTimeout(hide, motion.prefersReduced ? 0 : 900), { once: true });
      }
      // Safety: never leave the preloader stuck
      setTimeout(hide, 3500);
    });
  }
}
