import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input } from '@angular/core';
import gsap from 'gsap';
import { Motion } from '../core/motion';

/**
 * Fades the element in when it scrolls into view.
 * Optional variant: `appReveal` (up, default), `appReveal="left"`,
 * `appReveal="right"` or `appReveal="scale"`.
 */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  readonly variant = input<'' | 'up' | 'left' | 'right' | 'scale'>('', { alias: 'appReveal' });
  readonly revealDelay = input(0);

  constructor() {
    const el = inject(ElementRef).nativeElement as HTMLElement;
    const motion = inject(Motion);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (motion.prefersReduced) return;
      const from: gsap.TweenVars = {
        opacity: 0, duration: 0.9, ease: 'power3.out', delay: this.revealDelay(),
        // clearProps must NOT live in the tween vars: ScrollTrigger's on-load
        // refresh() reverts pending tweens, and reverting applies clearProps —
        // un-hiding the element before its trigger ever fires.
        onComplete: () => gsap.set(el, { clearProps: 'all' }),
        scrollTrigger: { trigger: el, start: 'top 86%' }
      };
      switch (this.variant() || 'up') {
        case 'left': from['x'] = -60; break;
        case 'right': from['x'] = 60; break;
        case 'scale': from['scale'] = 0.92; from['y'] = 30; break;
        default: from['y'] = 46;
      }
      const tween = gsap.from(el, from);
      destroyRef.onDestroy(() => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    });
  }
}
