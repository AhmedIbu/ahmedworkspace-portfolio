import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { Motion } from '../../core/motion';
import { Magnetic } from '../../directives/magnetic';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Magnetic],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {
  protected readonly line1 = 'Full-Stack'.split('');
  protected readonly line2 = 'Developer'.split('');

  private readonly motion = inject(Motion);

  constructor() {
    const host = inject(ElementRef).nativeElement as HTMLElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (this.motion.prefersReduced) return;
      const hero = host.querySelector<HTMLElement>('.hero')!;

      // Intro: staggered entrance timed to follow the preloader
      const tl = gsap.timeline({ delay: 1.15 });
      tl.from(hero.querySelector('.hero__eyebrow'), { y: 26, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from(hero.querySelectorAll('.hero__word .char'), {
          yPercent: 110, opacity: 0, rotateX: -50,
          stagger: 0.035, duration: 0.9, ease: 'power4.out',
          // leftover per-char transforms break background-clip:text gradients
          clearProps: 'all'
        }, '-=0.35')
        .from(hero.querySelector('.hero__sub'), { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
        .from(hero.querySelectorAll('.hero__actions .btn'), { y: 24, opacity: 0, stagger: 0.12, duration: 0.6, ease: 'power3.out' }, '-=0.45')
        .from(hero.querySelector('.hero__scroll'), { opacity: 0, duration: 0.8 }, '-=0.2');

      // Hero drifts up slightly as you scroll away (parallax)
      const parallax = gsap.to(hero, {
        yPercent: -12, opacity: 0.25, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      });

      destroyRef.onDestroy(() => {
        tl.kill();
        parallax.scrollTrigger?.kill();
        parallax.kill();
      });
    });
  }

  protected go(event: Event, target: string): void {
    event.preventDefault();
    this.motion.scrollTo(target);
  }
}
