import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { Motion } from '../../core/motion';
import { Theme } from '../../core/theme';
import { Magnetic } from '../../directives/magnetic';

@Component({
  selector: 'app-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Magnetic],
  templateUrl: './nav.html',
  styleUrl: './nav.css'
})
export class Nav {
  protected readonly links = [
    { label: 'About', target: '#about' },
    { label: 'Skills', target: '#skills' },
    { label: 'Experience', target: '#experience' },
    { label: 'Projects', target: '#projects' },
    { label: 'Contact', target: '#contact' }
  ];
  protected readonly theme = inject(Theme);
  protected readonly scrolled = signal(false);
  protected readonly hidden = signal(false);
  protected readonly menuOpen = signal(false);

  private readonly motion = inject(Motion);
  private lastScroll = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const onScroll = () => {
        const y = window.scrollY;
        this.scrolled.set(y > 40);
        this.hidden.set(y > 500 && y > this.lastScroll);
        this.lastScroll = y;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }

  protected go(event: Event, target: string): void {
    event.preventDefault();
    this.menuOpen.set(false);
    this.motion.scrollTo(target);
  }

  protected toggleMenu(): void {
    this.menuOpen.update(open => !open);
  }
}
