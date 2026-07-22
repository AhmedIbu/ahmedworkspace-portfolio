import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input } from '@angular/core';
import gsap from 'gsap';
import { Motion } from '../core/motion';

/**
 * Staggers the element's direct children in (fade + rise) when the
 * container scrolls into view — for grids, pill rows and link lists.
 */
@Directive({ selector: '[appRevealStagger]' })
export class RevealStagger {
  readonly staggerEach = input(0.08);

  constructor() {
    const el = inject(ElementRef).nativeElement as HTMLElement;
    const motion = inject(Motion);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (motion.prefersReduced) return;
      const children = Array.from(el.children) as HTMLElement[];
      if (!children.length) return;
      const tween = gsap.from(children, {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        stagger: this.staggerEach(),
        // clearProps in the vars gets applied by ScrollTrigger's refresh
        // revert, un-hiding the children early — clear on completion instead
        onComplete: () => gsap.set(children, { clearProps: 'all' }),
        scrollTrigger: { trigger: el, start: 'top 86%' }
      });
      destroyRef.onDestroy(() => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    });
  }
}
